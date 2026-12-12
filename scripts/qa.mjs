/**
 * 本地视觉自查：按桌面 / 平板 / 移动三种视口截图，并检查横向溢出。
 * 用法：node scripts/qa.mjs [url]
 * 输出：.shots-tmp/qa-*.png（不进 public/，只是自己看）
 *
 * 截图时强制 prefers-reduced-motion: reduce：
 * 这样平滑滚动（Lenis）不会接管滚动，入场动画也会退化成极短的淡入，
 * 整页截图才稳定。
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'

const URL = process.argv[2] ?? 'http://localhost:5178/'
const OUT = path.resolve('.shots-tmp')

const viewports = [
  { name: 'desktop', width: 1440, height: 900, dsf: 1 },
  { name: 'tablet', width: 834, height: 1112, dsf: 1 },
  { name: 'mobile', width: 390, height: 844, dsf: 2 },
]

const sections = ['about', 'team', 'works', 'exploring', 'tools', 'approach', 'contact']

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 160))
    }
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 300))
  })
}

async function main() {
  await mkdir(OUT, { recursive: true })
  const browser = await chromium.launch({ channel: 'msedge' })

  try {
    for (const vp of viewports) {
      const page = await browser.newPage({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.dsf,
        isMobile: vp.name === 'mobile',
        hasTouch: vp.name === 'mobile',
        reducedMotion: 'reduce',
      })
      await page.goto(URL, { waitUntil: 'networkidle' })
      await page.waitForTimeout(900)

      // 横向溢出检查（移动端最容易翻车的项）
      const overflow = await page.evaluate(() => {
        const scrollWidth = document.documentElement.scrollWidth
        const innerWidth = window.innerWidth
        return { scrollWidth, innerWidth, overflow: scrollWidth - innerWidth }
      })
      process.stdout.write(
        `${vp.name}: ${overflow.innerWidth}px 视口, 内容宽 ${overflow.scrollWidth}px` +
          (overflow.overflow > 1 ? ` ⚠ 横向溢出 ${overflow.overflow}px` : ' ✓ 无横向溢出') +
          '\n',
      )

      await page.screenshot({ path: path.join(OUT, `qa-${vp.name}-hero.png`) })

      await scrollThrough(page)
      await page.screenshot({
        path: path.join(OUT, `qa-${vp.name}-full.png`),
        fullPage: true,
      })

      for (const id of sections) {
        const el = page.locator(`#${id}`)
        if ((await el.count()) === 0) continue
        await el.scrollIntoViewIfNeeded()
        await page.waitForTimeout(250)
        await el.screenshot({ path: path.join(OUT, `qa-${vp.name}-${id}.png`) })
      }

      if (vp.name === 'mobile') {
        await page.evaluate(() => window.scrollTo(0, 0))
        await page.getByRole('button', { name: '打开菜单' }).click()
        await page.waitForTimeout(500)
        await page.screenshot({ path: path.join(OUT, 'qa-mobile-menu.png') })
      }

      await page.close()
    }
  } finally {
    await browser.close()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
