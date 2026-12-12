import Lenis from 'lenis'
import { useReducedMotion } from 'motion/react'
import { useEffect } from 'react'

/**
 * 平滑滚动。
 * 单例保存在模块作用域，方便导航栏在任意位置调用 scrollToId。
 */
let instance: Lenis | null = null

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return

  if (instance) {
    instance.scrollTo(el, { offset: -64, duration: 1.05 })
    return
  }

  // 没有 Lenis（减少动效 / 尚未挂载）时退回浏览器原生行为
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

export function scrollToTop() {
  if (instance) {
    instance.scrollTo(0, { duration: 1.05 })
    return
  }
  window.scrollTo({ top: 0, behavior: 'auto' })
}

export function useLenis() {
  const reduce = useReducedMotion()

  useEffect(() => {
    // 用户在系统层面要求减少动效时，不接管滚动
    if (reduce) return

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      // 触屏保持原生滚动，避免移动端手感变差
      syncTouch: false,
    })
    instance = lenis

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      instance = null
    }
  }, [reduce])
}
