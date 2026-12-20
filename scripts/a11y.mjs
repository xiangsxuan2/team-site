/**
 * 可访问性 / SEO 自查（够用就行的轻量版，不是完整审计）。
 * 用法：node scripts/a11y.mjs [url]
 */
import { chromium } from 'playwright'

const URL = process.argv[2] ?? 'http://localhost:5178/'

async function main() {
  const browser = await chromium.launch({ channel: 'msedge' })
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)

  const report = await page.evaluate(() => {
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => ({
      level: Number(h.tagName[1]),
      text: (h.textContent ?? '').trim().slice(0, 48),
    }))

    const imagesWithoutAlt = [...document.querySelectorAll('img')].filter(
      (img) => !img.hasAttribute('alt'),
    ).length

    const unnamedControls = [
      ...document.querySelectorAll('a[href], button'),
    ].filter((el) => {
      const text = (el.textContent ?? '').trim()
      const label = el.getAttribute('aria-label') ?? el.getAttribute('title') ?? ''
      return !text && !label
    }).length

    const lang = document.documentElement.lang
    const title = document.title
    const description =
      document.querySelector('meta[name="description"]')?.getAttribute('content') ?? ''

    // 标题层级是否跳级（h2 -> h4 之类）
    const skips = []
    let prev = 0
    for (const h of headings) {
      if (prev && h.level > prev + 1) skips.push(`h${prev} → h${h.level}（${h.text}）`)
      prev = h.level
    }

    return {
      lang,
      title,
      descriptionLength: description.length,
      h1: headings.filter((h) => h.level === 1).length,
      headings,
      skips,
      imagesWithoutAlt,
      unnamedControls,
      hasMain: Boolean(document.querySelector('main')),
    }
  })

  await browser.close()

  console.log('lang:', report.lang)
  console.log('title:', report.title)
  console.log('meta description 长度:', report.descriptionLength)
  console.log('h1 数量:', report.h1, report.h1 === 1 ? '✓' : '⚠ 应恰好 1 个')
  console.log('标题层级跳级:', report.skips.length ? `⚠ ${report.skips.join(' / ')}` : '✓ 无')
  console.log('缺 alt 的图片:', report.imagesWithoutAlt, report.imagesWithoutAlt === 0 ? '✓' : '⚠')
  console.log('无可访问名称的链接/按钮:', report.unnamedControls, report.unnamedControls === 0 ? '✓' : '⚠')
  console.log('<main> 存在:', report.hasMain ? '✓' : '⚠')
  if (report.h1 !== 1 || report.skips.length || report.imagesWithoutAlt ||
      report.unnamedControls || !report.hasMain || !report.title || !report.lang) {
    process.exitCode = 1
  }
  console.log('\n标题大纲:')
  for (const h of report.headings) {
    console.log(`${'  '.repeat(Math.max(0, h.level - 1))}h${h.level} ${h.text}`)
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
