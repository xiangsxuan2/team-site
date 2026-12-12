import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GithubMark } from '@/components/icons/GithubMark'
import { nav, site } from '@/data/site'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { scrollToId, scrollToTop } from '@/hooks/useLenis'

const GITHUB_URL = 'https://github.com/xiangsxuan2'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 菜单打开时支持 Esc 关闭
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
          scrolled
            ? 'border-b border-border bg-background/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div
          className={cn(
            'container-page flex items-center justify-between transition-[height] duration-300',
            scrolled ? 'h-14' : 'h-20',
          )}
        >
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-baseline gap-2 text-left"
            aria-label={`${site.name} — 回到顶部`}
          >
            <span className="text-sm font-medium tracking-[0.16em]">{site.name}</span>
            <span className="hidden font-mono text-eyebrow uppercase text-muted-foreground sm:inline">
              / 产品工作室
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="rounded-full px-3 py-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="GitHub（在新窗口打开）"
            >
              <GithubMark className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? '关闭菜单' : '打开菜单'}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.25, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-background px-6 md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="移动端导航">
              {nav.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : 0.04 * i, duration: 0.4, ease: EASE }}
                  className="flex items-baseline gap-3 border-b border-border py-4 text-left"
                >
                  <span className="text-3xl font-medium tracking-tight">{item.label}</span>
                  {item.labelEn ? (
                    <span className="font-mono text-eyebrow uppercase text-muted-foreground">
                      {item.labelEn}
                    </span>
                  ) : null}
                </motion.button>
              ))}
            </nav>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-10 inline-flex items-center gap-2 font-mono text-eyebrow uppercase tracking-[0.16em] text-muted-foreground"
            >
              <GithubMark className="size-4" /> github.com/xiangsxuan2
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
