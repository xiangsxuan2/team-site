import { ArrowUpRight, Mail } from 'lucide-react'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { contacts, site } from '@/data/site'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-ink text-ink-foreground">
      <div className="container-page py-[clamp(5rem,11vw,9rem)]">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-eyebrow uppercase text-white/40">
            <span>07</span>
            <span className="h-px w-8 bg-white/20" />
            <span>Contact</span>
          </div>
        </Reveal>

        <RevealGroup className="mt-10" stagger={0.1}>
          <RevealItem>
            <p className="text-h2 font-medium text-balance">{site.contactLine}</p>
          </RevealItem>
          <RevealItem>
            {/* 中文用衬线但不斜体：倾斜的中文大字在高字号下会糊成一团 */}
            <p className="text-h2 font-serif font-normal text-signal text-balance">
              {site.contactLineEmphasis}
            </p>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 font-mono text-eyebrow uppercase text-white/35">
              {site.contactLineEn}
            </p>
          </RevealItem>
        </RevealGroup>

        <Reveal className="mt-16 lg:mt-24" delay={0.1}>
          <div className="grid gap-8 border-t border-white/15 pt-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="max-w-xs text-sm leading-relaxed text-white/50 text-pretty">
                {site.footerNote} 想聊产品、聊技术，或者一起做点什么，随时找我们。
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <ul className="grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2">
                {contacts.map((contact, i) => {
                  const isMail = contact.kind === 'mail'
                  // 单数条数时最后一条占满整行，避免右下角留一个空格子
                  const spanFull = contacts.length % 2 === 1 && i === contacts.length - 1

                  return (
                    <li key={contact.href} className={spanFull ? 'sm:col-span-2' : undefined}>
                      <a
                        href={contact.href}
                        target={isMail ? undefined : '_blank'}
                        rel={isMail ? undefined : 'noreferrer noopener'}
                        className="group flex items-center justify-between gap-4 bg-ink px-5 py-5 transition-colors hover:bg-white/5"
                      >
                        <span>
                          <span className="block font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/40">
                            {contact.label}
                          </span>
                          <span className="mt-1 block text-sm break-all text-white/90">
                            {contact.display ??
                              contact.href.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          </span>
                        </span>
                        {isMail ? (
                          <Mail className="size-4 shrink-0 text-white/40 transition-colors duration-300 group-hover:text-white" />
                        ) : (
                          <ArrowUpRight className="size-4 shrink-0 text-white/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
