import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { GithubMark } from '@/components/icons/GithubMark'
import { Section } from '@/components/layout/Section'
import { contacts, site } from '@/data/site'
import { eventYear } from '@/data/hackathon'

export function Contact() {
  return (
    <Section id="contact" title={<>{site.contactLine}<br />{site.contactLineEmphasis}</>}>
      <div className="contacts">
        {contacts.map(link => {
          const mail = link.kind === 'mail'
          return (
            <a key={link.kind} href={link.href} target={mail ? undefined : '_blank'} rel="noopener noreferrer">
              {mail ? <Mail size={20} /> : <GithubMark width={20} height={20} />}
              {link.href.replace(/^(https:\/\/|mailto:)/, '')}
              <ArrowUpRight size={19} />
            </a>
          )
        })}
      </div>
      <footer>
        <span>© {eventYear} {site.name}</span>
        <a href="#top">回到顶部 <ArrowUp size={16} /></a>
      </footer>
    </Section>
  )
}
