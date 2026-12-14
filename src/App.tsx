import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { useLenis } from '@/hooks/useLenis'
import { About } from '@/sections/About'
import { Approach } from '@/sections/Approach'
import { CaseStudy } from '@/sections/CaseStudy'
import { Contact } from '@/sections/Contact'
import { Hero } from '@/sections/Hero'
import { SmallTools } from '@/sections/SmallTools'
import { Team } from '@/sections/Team'
import { Works } from '@/sections/Works'

export default function App() {
  useLenis()

  return (
    <div className="min-h-svh bg-background">
      <a
        href="#works"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        跳到作品
      </a>

      <SiteHeader />

      <main>
        <Hero />
        <About />
        <Team />
        <Works />
        <CaseStudy />
        <SmallTools />
        <Approach />
        <Contact />
      </main>

      <SiteFooter />
    </div>
  )
}
