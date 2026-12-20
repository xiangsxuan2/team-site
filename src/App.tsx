import { SiteHeader } from '@/components/layout/SiteHeader'
import { useLenis } from '@/hooks/useLenis'
import { Contact } from '@/sections/Contact'
import { Hackathon } from '@/sections/Hackathon'
import { Hero } from '@/sections/Hero'
import { Team } from '@/sections/Team'
import { Works } from '@/sections/Works'

export default function App() {
  useLenis()

  return (
    <>
      <a href="#works" className="skip-link">跳到作品</a>
      <SiteHeader />
      <main>
        <Hero />
        <Team />
        <Works />
        <Hackathon />
        <Contact />
      </main>
    </>
  )
}
