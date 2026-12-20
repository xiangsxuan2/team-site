import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { GithubMark } from '@/components/icons/GithubMark'
import { github, nav, site } from '@/data/site'
import { asset } from '@/lib/asset'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = nav.map(({ id }) => document.getElementById(id)!)
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = atEnd ? sections.at(-1) : sections.findLast(el => el.getBoundingClientRect().top <= 100)
      setActive(current?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const close = () => setOpen(false)
    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('resize', close)
    }
  }, [open])

  const links = nav.map(({ id, label, labelEn }) => (
    <a key={id} href={'#' + id} onClick={() => setOpen(false)}
       aria-current={active === id ? 'location' : undefined}>
      {label}<span lang="en">{labelEn}</span>
    </a>
  ))

  return (
    <header className="masthead" onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
    }}>
      <div className="container-page head-inner">
        <a href="#top" className="brand" aria-label={site.name + '，回到顶部'} onClick={() => setOpen(false)}>
          <img src={asset('favicon.svg')} alt="" width="34" height="34" />
          {site.name}
        </a>
        <nav className="desktop-nav" aria-label="主导航">{links}</nav>
        <a href={github.href} target="_blank" rel="noopener noreferrer" className="github" aria-label="GitHub（在新窗口打开）">
          <GithubMark width="19" height="19" /> <span>GitHub</span><ArrowUpRight size={15} />
        </a>
        <button ref={toggle} type="button" className="menu-toggle" onClick={() => setOpen(!open)}
                aria-label={open ? '关闭菜单' : '打开菜单'} aria-controls="mobile-menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="mobile-menu" aria-label="移动端导航" hidden={!open}>{links}</nav>
      </div>
    </header>
  )
}
