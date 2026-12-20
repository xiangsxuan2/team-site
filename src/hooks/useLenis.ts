import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useReducedMotion } from 'motion/react'
import { useEffect } from 'react'

// 保留浏览器原生的链接、焦点、前进和后退行为。旧版分享链接仍能定位到新章节。
const redirects = new Map([['about', 'top'], ['case', 'trade-ai'], ['approach', 'hackathon']])

function alignHash() {
  const hash = window.location.hash.slice(1)
  if (!hash) return
  const id = redirects.get(hash) ?? hash
  document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
}

export function useLenis() {
  const reduce = useReducedMotion()

  useEffect(() => {
    const frame = requestAnimationFrame(alignHash)
    const onChange = () => {
      if (redirects.has(window.location.hash.slice(1))) alignHash()
    }
    window.addEventListener('hashchange', onChange)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', onChange)
    }
  }, [])

  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ autoRaf: true, stopInertiaOnNavigate: true, lerp: 0.1 })
    return () => lenis.destroy()
  }, [reduce])
}
