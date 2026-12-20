// 本地生产预览回归。使用真实键盘、菜单和原生视频，不访问外站。
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const url = process.argv[2] ?? 'http://localhost:5178/'
const browser = await chromium.launch({ channel: 'msedge' })
const errors = []
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.setDefaultTimeout(6000)
page.on('pageerror', e => errors.push(e.message))
const videos = []
page.on('request', req => {
  if (req.url().endsWith('.mp4')) videos.push(req.url())
})

async function checkTarget(id) {
  await page.waitForFunction(target => {
    const rect = document.getElementById(target).getBoundingClientRect()
    const header = document.querySelector('header').getBoundingClientRect()
    return rect.top >= header.bottom - 2 && rect.top < window.innerHeight
  }, id)
}

try {
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)
  const roster = page.locator('.roster button')
  const player = page.locator('#workstation video')
  assert.equal(await roster.count(), 5)
  assert.match(await page.locator('.roster [aria-pressed=true]').innerText(), /客服/)
  assert.equal(videos.length, 0, '首屏不应请求视频')
  assert.equal(await page.locator('a[href*="/dev"]').count(), 0)
  assert.equal(await page.locator('a[href^="mailto:"]').getAttribute('href'), 'mailto:xiangshouxuan@foxmail.com')
  await page.keyboard.press('Tab')
  assert.equal(await page.locator(':focus').textContent(), '跳到作品')
  await page.keyboard.press('Enter')
  await checkTarget('works')
  const media = ['compliance', 'customer-service', 'ops-daily', 'radar-feed', 'forex-brief']
  let previous
  for (const [i, name] of media.entries()) {
    const button = roster.nth(i)
    await button.press('Enter')
    assert.equal(await button.getAttribute('aria-pressed'), 'true')
    assert.equal(await player.getAttribute('src'), new URL('case/' + name + '.mp4', url).pathname)
    assert.equal(await player.getAttribute('poster'), await page.locator('.player img').getAttribute('src'))
    assert.ok(await player.evaluate(v => v.paused))
    if (previous) assert.ok(await previous.evaluate(v => v.paused), '切换员工时应停止之前的视频')
    await page.locator('.player button').press('Space')
    await page.waitForFunction(() => {
      const v = document.querySelector('video')
      return v && !v.paused && v.controls && v.currentTime > 0
    })
    previous = await player.elementHandle()
    const timing = await player.evaluate(v => Math.round(v.duration))
    assert.ok((await page.locator('#workstation small').innerText()).endsWith('0:' + timing))
  }
  await player.press('Space')
  await page.waitForFunction(() => document.querySelector('video').paused)
  console.log('✓ 5 个岗位的封面、时长、按需播放、切换停止和键盘暂停')
  await page.route('**/case/*.mp4', route => route.abort())
  await roster.first().click()
  await page.locator('.player button').click()
  await page.locator('#workstation [role=status]').waitFor()
  assert.ok(await page.locator('.player img').isVisible())
  console.log('✓ 视频失败后保留封面与官网链接')
  for (const [hash, id] of [['case','trade-ai'], ['approach','hackathon'], ['about','top'], ['deeptouch','deeptouch']]) {
    await page.goto(url + '#' + hash)
    await page.reload({ waitUntil: 'load' })
    if (id === 'top') await page.waitForFunction(() => window.scrollY === 0)
    else await checkTarget(id)
  }
  await page.locator('footer a').click()
  await page.waitForFunction(() => window.scrollY === 0)
  console.log('✓ 旧链接、刷新定位、回到顶部')
  for (const width of [1440, 1024, 834, 760, 640, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 844 })
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '溢出 ' + width)
    if (width !== 1440 && width !== 390) continue
    const mobile = width === 390
    const toggle = page.getByRole('button', { name: '打开菜单' })
    if (mobile) {
      await toggle.click()
      await page.keyboard.press('Escape')
      assert.ok(await toggle.isVisible())
    }
    for (const id of ['team', 'works', 'hackathon', 'contact']) {
      if (mobile) await toggle.click()
      await page.locator('nav:visible a[href="#' + id + '"]').click()
      await checkTarget(id)
      if (mobile) assert.ok(await toggle.isVisible())
    }
  }
  console.log('✓ 多宽度、桌面与手机菜单、Esc 和章节定位')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.route('**/*.webp', route => route.abort())
  await page.reload()
  await page.locator('.hero-actions a[href="#team"]').click()
  await checkTarget('team')
  await page.locator('.brand').click()
  await page.locator('.hero-actions a[href="#works"]').click()
  await checkTarget('works')
  await page.locator('#deeptouch').scrollIntoViewIfNeeded()
  await page.locator('.review .review-photo [aria-hidden=true]').waitFor()
  assert.ok(await page.locator('.proof').isVisible())
  console.log('✓ 减少动效、首屏两个入口、图片加载失败后的示例与占位')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
