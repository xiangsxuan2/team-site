/**
 * 生成社交预览图（Open Graph），1200×630。
 * 用法：先起 dev server，再 node scripts/og.mjs
 * 输出：public/og.png
 */
import path from 'node:path'
import { chromium } from 'playwright'

const URL = process.env.OG_URL ?? 'http://localhost:5178/'
const OUT = path.resolve('public/og.png')

async function main() {
  const browser = await chromium.launch({ channel: 'msedge' })
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    })
    await page.goto(URL, { waitUntil: 'networkidle' })
    await page.addStyleTag({ content: `
      .desktop-nav, .github, .hero-actions, .skip-link { display: none; }
      .hero-kicker { position: absolute; right: 48px; top: 28px; font-size: 15px; }
      .hero-body { padding-block: 0; min-height: 425px; }
      .masthead { background: transparent; backdrop-filter: none; }
      .hero h1 { margin-top: 0; }
      .hero-copy { max-width: none; }
      .linked-rings { max-width: 393px; justify-self: center; }
      .figures { padding-block: 37px; }
    ` })
    await page.evaluate(() => document.fonts.ready)
    await page.locator('.figures').waitFor()
    await page.screenshot({ path: OUT })
    process.stdout.write(`✓ ${path.relative(process.cwd(), OUT)}\n`)
  } finally {
    await browser.close()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
