import { ArrowUp } from 'lucide-react'
import { site } from '@/data/site'
import { scrollToTop } from '@/hooks/useLenis'

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink text-ink-foreground">
      <div className="container-page flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white/40">
          <span>© {site.year} {site.name}</span>
          <span className="hidden size-1 rounded-full bg-white/20 sm:block" />
          <span>React · TypeScript · Tailwind · Motion</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex w-fit items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white/50 transition-colors hover:text-white"
        >
          Back to top
          <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  )
}
