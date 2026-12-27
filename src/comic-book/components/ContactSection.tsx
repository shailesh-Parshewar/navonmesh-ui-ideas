import { ArrowUp, Mail, Zap } from 'lucide-react'
import { COMIC_DATA } from '../data/comicData'
import { MegaphoneIllustration } from './ComicIllustrations'
import { ComicButton, ComicPanel, HalftoneBackground, SpeechBubble } from './ComicPrimitives'

export function ContactSection() {
  const { contact } = COMIC_DATA

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#B79AE8] px-5 py-24 sm:px-10"
    >
      <HalftoneBackground dotColor="#251C2D" opacity={0.1} />

      <div className="relative z-10 mx-auto max-w-4xl">
        <ComicPanel bg="#FFF1D6" className="contact-panel p-8 sm:p-12" shadow="10px 10px 0px #251C2D">
          <div className="flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
            <div className="shrink-0 -rotate-6">
              <MegaphoneIllustration />
            </div>

            <div className="flex-1">
              <SpeechBubble bg="#FFD35A" className="mb-4 inline-block">
                <span
                  className="text-base font-extrabold uppercase tracking-wider text-[#251C2D]"
                  style={{ fontFamily: 'var(--font-comic-heading)' }}
                >
                  TO BE CONTINUED... WITH YOUR TEAM!
                </span>
              </SpeechBubble>

              <h2
                className="text-4xl tracking-wide text-[#251C2D] sm:text-5xl"
                style={{ fontFamily: 'var(--font-comic-hero)' }}
              >
                READY TO SHIP?
              </h2>
              <p
                className="mt-2 text-base font-medium text-[#251C2D]"
                style={{ fontFamily: 'var(--font-comic-body)' }}
              >
                Reach out to the <strong>{contact.team}</strong> for sponsorships, track questions, or campus logistics.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 border-[2.5px] border-[#251C2D] bg-[#FFF1D6] px-4 py-2 text-sm font-bold text-[#251C2D] shadow-[3px_3px_0px_#251C2D] hover:bg-[#FFD35A]"
                >
                  <Mail className="h-4 w-4 text-[#F47735]" />
                  {contact.email}
                </a>
                {contact.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="border-[2.5px] border-[#251C2D] bg-[#B79AE8] px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-[#251C2D] shadow-[3px_3px_0px_#251C2D] hover:bg-[#F47735]"
                    style={{ fontFamily: 'var(--font-comic-heading)' }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap justify-center gap-4 md:justify-start">
                <ComicButton href={contact.registerHref} bg="#F47735" className="text-base">
                  <Zap className="h-4 w-4" />
                  Register Now!
                </ComicButton>
                <ComicButton href="#hero" bg="#FFD35A" className="text-base">
                  <ArrowUp className="h-4 w-4" />
                  Back to Cover
                </ComicButton>
              </div>
            </div>
          </div>
        </ComicPanel>
      </div>
    </section>
  )
}
