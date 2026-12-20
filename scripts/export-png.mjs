#!/usr/bin/env node
/**
 * 把 team-site 整页导出成高清 PNG 长图。
 *
 * 用法：
 *   node scripts/export-png.mjs [url] [out.png] [--open]
 *   node scripts/export-png.mjs --url <url> --out <file> --open
 *
 * 默认：线上站点 → exports/团队名片-高清长图-YYYYMMDD-HHmmss.png
 * 规格：1440 CSS px 宽 × 2 倍像素密度 = 2880 px 宽，高度随页面内容自适应。
 *
 * 几个关键点：
 * - 用本机 Edge（channel: 'msedge'），不需要下载 Chromium。
 * - reducedMotion + 逐屏滚动：让 whileInView 入场动画全部播完，再截整页。
 * - --disable-gpu：避免 Windows 下超长整页截图出现内容重复的 Chromium 问题。
 */
import { spawn } from 'node:child_process'
import { mkdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DEFAULT_URL = 'https://xiangsxuan2.github.io/team-site/'
const VIEWPORT = { width: 1440, height: 900 }
const SCALE = 2
const MAX_CSS_HEIGHT = 40_000

const HELP = `
用法：node scripts/export-png.mjs [url] [out.png] [--open]

  url       要导出的页面，默认 ${DEFAULT_URL}
  out.png   输出文件，默认 exports/团队名片-高清长图-时间.png
  --url     指定页面地址（与位置参数二选一）
  --out     指定输出文件（与位置参数二选一）
  --open    导出后用资源管理器定位到文件
  -h, --help 显示这段帮助
`.trim()

function parseArgs(argv) {
  const options = {
    url: process.env.TEAM_SITE_URL || DEFAULT_URL,
    out: process.env.TEAM_SITE_OUT || '',
    open: false,
    help: false,
  }
  const positional = []

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--open') {
      options.open = true
    } else if (arg === '-h' || arg === '--help') {
      options.help = true
    } else if (arg === '--url' || arg === '--out') {
      const value = argv[i + 1]
      if (!value || value.startsWith('-')) {
        throw new Error(`${arg} 后面需要提供一个值`)
      }
      options[arg.slice(2)] = value
      i += 1
    } else if (arg.startsWith('-')) {
      throw new Error(`不认识的参数：${arg}`)
    } else {
      positional.push(arg)
    }
  }

  if (positional[0]) options.url = positional[0]
  if (positional[1]) options.out = positional[1]
  if (positional.length > 2) {
    throw new Error('最多只能传两个位置参数：url 和 out.png')
  }

  return options
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function timestamp(date = new Date()) {
  return (
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}` +
    `-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
  )
}

function formatMegabytes(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

/** 直接读 PNG 的 IHDR，避免为了拿尺寸再引入图像库。 */
function readPngSize(buffer) {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  if (buffer.length < 24 || !buffer.subarray(0, 8).equals(signature)) {
    throw new Error('导出的文件不是有效的 PNG')
  }
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  }
}

async function launchBrowser() {
  const args = ['--disable-gpu', '--hide-scrollbars']
  const attempts = [
    { channel: 'msedge', label: 'Microsoft Edge' },
    { channel: 'chrome', label: 'Google Chrome' },
    { label: 'Playwright 自带 Chromium' },
  ]
  const errors = []

  for (const { channel, label } of attempts) {
    try {
      const browser = await chromium.launch({ ...(channel ? { channel } : {}), args })
      return { browser, label }
    } catch (error) {
      errors.push(`${label}: ${error.message.split('\n')[0]}`)
    }
  }

  throw new Error(`没有可用的浏览器，请安装 Edge 或 Chrome。\n${errors.join('\n')}`)
}

async function waitForAssets(page) {
  await page.evaluate(() => document.fonts.ready)

  await page.evaluate(async () => {
    const images = Array.from(document.images)
    await Promise.all(
      images.map((image) => {
        image.loading = 'eager'
        if (image.complete && image.naturalWidth > 0) return Promise.resolve()
        return new Promise((resolve) => {
          const done = () => resolve()
          image.addEventListener('load', done, { once: true })
          image.addEventListener('error', done, { once: true })
          setTimeout(done, 15_000)
        })
      }),
    )
  })
}

async function scrollThroughPage(page) {
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
    const pageHeight = () =>
      Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
        document.documentElement.offsetHeight,
      )

    // 逐屏往下滚，触发所有 whileInView 入场动画；Lenis 在 reduce 模式下不接管滚动。
    const step = Math.max(300, Math.round(window.innerHeight * 0.65))
    for (let y = 0; y <= pageHeight(); y += step) {
      window.scrollTo(0, y)
      await sleep(130)
    }

    window.scrollTo(0, pageHeight())
    await sleep(600)
    window.scrollTo(0, 0)
    await sleep(500)
  })

  // 兜底：如果仍有元素的入场样式停在透明状态，直接恢复为最终态。
  await page.evaluate(() => {
    document.querySelectorAll('[style*="opacity"]').forEach((element) => {
      const style = window.getComputedStyle(element)
      if (Number.parseFloat(style.opacity) >= 1) return
      element.style.opacity = '1'
      if (style.transform !== 'none') {
        element.style.transform = 'none'
      }
    })
  })
}

async function exportPng({ browser, url, out }) {
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: SCALE,
    reducedMotion: 'reduce',
    colorScheme: 'light',
    locale: 'zh-CN',
  })
  const page = await context.newPage()
  page.setDefaultTimeout(30_000)

  try {
    process.stdout.write(`正在打开页面：${url}\n`)
    let response = null
    try {
      response = await page.goto(url, { waitUntil: 'networkidle', timeout: 90_000 })
    } catch (error) {
      // 只放过“页面已打开、但网络一直不空闲”的超时；真正打不开页面时直接报错，
      // 避免把浏览器的错误页当作站点截图导出。
      const currentUrl = page.url()
      if (currentUrl === 'about:blank' || currentUrl.startsWith('chrome-error://')) {
        throw new Error(`无法打开页面：${error.message.split('\n')[0]}`)
      }
      process.stdout.write(`  （网络空闲等待超时，继续导出：${error.message.split('\n')[0]}）\n`)
    }

    if (response && !response.ok()) {
      throw new Error(`页面返回 HTTP ${response.status()}：${url}`)
    }

    await waitForAssets(page)
    await scrollThroughPage(page)

    // 暂停 CSS 动画和过渡，避免截图时出现半帧。
    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation-play-state: paused !important;
          transition: none !important;
          caret-color: transparent !important;
        }
        html { scroll-behavior: auto !important; }
      `,
    })

    const metrics = await page.evaluate(() => ({
      viewportWidth: window.innerWidth,
      pageHeight: Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
        document.documentElement.offsetHeight,
      ),
      contentWidth: document.documentElement.scrollWidth,
    }))

    if (metrics.contentWidth > metrics.viewportWidth + 1) {
      process.stdout.write(
        `  （提示：页面有 ${metrics.contentWidth - metrics.viewportWidth}px 横向溢出，将按视口宽度导出）\n`,
      )
    }
    if (metrics.pageHeight > MAX_CSS_HEIGHT) {
      throw new Error(
        `页面高度 ${metrics.pageHeight}px 超过安全上限 ${MAX_CSS_HEIGHT}px，` +
          '请检查页面是否异常，或调整脚本里的 MAX_CSS_HEIGHT。',
      )
    }

    const expectedWidth = VIEWPORT.width * SCALE
    const expectedHeight = Math.round(metrics.pageHeight * SCALE)
    process.stdout.write(
      `正在生成高清长图：${expectedWidth} × ${expectedHeight} px（${SCALE} 倍像素密度）…\n`,
    )

    await page.screenshot({
      path: out,
      type: 'png',
      fullPage: true,
      animations: 'disabled',
      timeout: 120_000,
    })

    const buffer = await readFile(out)
    const size = readPngSize(buffer)
    const fileInfo = await stat(out)
    const widthOff = Math.abs(size.width - expectedWidth)
    const heightOff = Math.abs(size.height - expectedHeight)
    if (widthOff > 2 || heightOff > 4) {
      throw new Error(
        `导出的图片尺寸异常：实际 ${size.width} × ${size.height}，` +
          `期望 ${expectedWidth} × ${expectedHeight}。请重新运行；若仍失败，请检查浏览器版本。`,
      )
    }

    return {
      out,
      width: size.width,
      height: size.height,
      bytes: fileInfo.size,
    }
  } finally {
    await context.close()
  }
}

function revealInExplorer(file) {
  if (process.platform !== 'win32') return
  try {
    const child = spawn('explorer.exe', ['/select,', file], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    })
    child.on('error', () => {})
    child.unref()
  } catch {
    // 打开资源管理器失败不影响导出结果。
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2))
  if (options.help) {
    process.stdout.write(`${HELP}\n`)
    return
  }

  const url = new URL(options.url).toString()
  const out = path.resolve(
    options.out || path.join(PROJECT_ROOT, 'exports', `团队名片-高清长图-${timestamp()}.png`),
  )
  await mkdir(path.dirname(out), { recursive: true })

  const { browser, label } = await launchBrowser()
  process.stdout.write(`使用浏览器：${label}\n`)

  try {
    const result = await exportPng({ browser, url, out })
    process.stdout.write(
      `\n✓ 导出成功\n  文件：${result.out}\n  尺寸：${result.width} × ${result.height} px\n  大小：${formatMegabytes(result.bytes)}\n`,
    )

    if (options.open) revealInExplorer(result.out)
  } finally {
    await browser.close()
  }
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error)
  process.stderr.write(`\n✗ 导出失败：${message}\n`)
  if (error instanceof Error && error.name === 'TimeoutError') {
    process.stderr.write('  网络可能较慢，请检查网络后重试。\n')
  }
  process.exitCode = 1
})
