/**
 * 截图管线：把线上产品的真实界面抓成统一规格的封面。
 *
 * 用法：node scripts/shoot.mjs [id ...]（不传 id 时全部重拍）
 *
 * 约定：
 * - 只截团队自己的站点，不截第三方内容（版权 + 时效）。
 * - 两个产品都是竖屏形态，所以统一按移动端视口抓，再合成到 16:10 的画布上，
 *   保证两张卡片在视觉上"同一套规范"。
 * - 用 Playwright + 本机 Edge（channel: 'msedge'），不额外下载 Chromium。
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'
import sharp from 'sharp'

const OUT_DIR = path.resolve('public/shots')
const TMP_DIR = path.resolve('.shots-tmp')

const COVER = { width: 1600, height: 1000 }
const PHONE_HEIGHT = 880
const PHONE_RADIUS = 26

const shots = [
  {
    id: 'deeptouch',
    url: 'https://deeptouch.space/',
    waitFor: 5000,
    // 画布背景取自产品自身的主题色，避免"截图贴在别处"的割裂感
    tone: { from: '#f7f6f4', to: '#e8e6e3' },
  },
  {
    id: 'card-preview',
    url: 'https://xiangsxuan2.github.io/Card-Preview/',
    waitFor: 7000,
    tone: { from: '#0e1c17', to: '#050d0a' },
  },
  {
    id: 'miao',
    url: 'https://xiangsxuan2.github.io/Miao/',
    waitFor: 9000,
    tone: { from: '#12261c', to: '#060d0a' },
  },
]

const requested = new Set(process.argv.slice(2))
const selectedShots = requested.size > 0 ? shots.filter((shot) => requested.has(shot.id)) : shots

async function shoot(browser, shot) {
  const page = await browser.newPage({
    viewport: { width: 430, height: 932 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'zh-CN',
    reducedMotion: 'reduce',
  })

  process.stdout.write(`→ ${shot.url}\n`)
  await page
    .goto(shot.url, { waitUntil: 'networkidle', timeout: 60_000 })
    .catch(() => process.stdout.write('  (networkidle 超时，继续截图)\n'))
  await page.waitForTimeout(shot.waitFor)

  const raw = path.join(TMP_DIR, `${shot.id}.png`)
  await page.screenshot({ path: raw, animations: 'disabled' })
  await page.close()
  return raw
}

function background({ from, to }) {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${COVER.width}" height="${COVER.height}">
      <defs>
        <radialGradient id="g" cx="50%" cy="42%" r="72%">
          <stop offset="0%" stop-color="${from}" />
          <stop offset="100%" stop-color="${to}" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)" />
    </svg>`,
  )
}

async function compose(rawPath, outPath, tone) {
  const phone = await sharp(rawPath)
    .resize({ height: PHONE_HEIGHT })
    .png()
    .toBuffer()
  const { width, height } = await sharp(phone).metadata()

  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="${width}" height="${height}" rx="${PHONE_RADIUS}" ry="${PHONE_RADIUS}" fill="#fff" />
    </svg>`,
  )
  const rounded = await sharp(phone)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()

  // 一层柔和的投影，把"截图"从背景里抬起来（否则浅色产品会和浅色画布糊在一起）
  const shadow = await sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width + 120}" height="${height + 120}">
        <rect x="60" y="60" width="${width}" height="${height}" rx="${PHONE_RADIUS}" ry="${PHONE_RADIUS}" fill="#000" fill-opacity="0.34" />
      </svg>`,
    ),
  )
    .blur(38)
    .png()
    .toBuffer()

  const left = Math.round((COVER.width - width) / 2)
  const top = Math.round((COVER.height - height) / 2)

  await sharp(background(tone))
    .composite([
      { input: shadow, top: top - 60 + 16, left: left - 60 },
      {
        input: rounded,
        top,
        left,
      },
    ])
    .webp({ quality: 82, effort: 5 })
    .toFile(outPath)

  return { width, height }
}

async function main() {
  await mkdir(TMP_DIR, { recursive: true })
  await mkdir(OUT_DIR, { recursive: true })

  const browser = await chromium.launch({ channel: 'msedge' })
  try {
    for (const shot of selectedShots) {
      const raw = await shoot(browser, shot)
      const out = path.join(OUT_DIR, `${shot.id}.webp`)
      await compose(raw, out, shot.tone)
      process.stdout.write(`  ✓ ${path.relative(process.cwd(), out)}\n`)
    }
  } finally {
    await browser.close()
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
