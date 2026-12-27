import { ArrowDown, Zap } from 'lucide-react'
import { COMIC_DATA } from '../data/comicData'
import { MascotHeroIllustration } from './ComicIllustrations'
import { ActionBurst, ComicButton, ComicPanel, HalftoneBackground, SpeechBubble } from './ComicPrimitives'

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b-[4px] border-[#251C2D] bg-[#FFF1D6] px-5 pb-16 pt-8 sm:px-10 sm:pb-24 sm:pt-12"
    >
      <HalftoneBackground dotColor="#251C2D" opacity={0.07} />

      {/* Explosive comic radial rays behind cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-conic-gradient(from 0deg at 50% 48%, #FFD35A 0deg 10deg, transparent 10deg 24deg)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Top Comic Issue Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-[#251C2D] pb-4">
          <span
            className="border-[2.5px] border-[#251C2D] bg-[#FFD35A] px-3 py-1 text-xs font-bold tracking-widest text-[#251C2D] shadow-[3px_3px_0px_#251C2D]"
            style={{ fontFamily: 'var(--font-comic-heading)' }}
          >
            {COMIC_DATA.issueTag}
          </span>
          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#251C2D]">
            <a href="#about" className="hover:underline">Story</a>
            <a href="#schedule" className="hover:underline">Schedule</a>
            <a href="#prizes" className="hover:underline">Prizes</a>
            <a href="#categories" className="hover:underline">Tracks</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>
        </div>

        {/* Cover Layout */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="hero-pop inline-block -rotate-2 border-[3px] border-[#251C2D] bg-[#B79AE8] px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#251C2D] shadow-[4px_4px_0px_#251C2D]">
              {COMIC_DATA.heroCaption}
            </div>

            <h1
              className="hero-title mt-5 -rotate-1 text-7xl leading-[0.9] tracking-wide text-[#F47735] sm:text-8xl lg:text-[124px]"
              style={{
                fontFamily: 'var(--font-comic-hero)',
                WebkitTextStroke: '3px #251C2D',
                textShadow: '7px 7px 0px #251C2D',
              }}
            >
              {COMIC_DATA.title}
            </h1>

            <div className="hero-pop mt-6 max-w-xl">
              <SpeechBubble bg="#FFF1D6" tailSide="top-left">
                <p
                  className="text-base font-medium leading-relaxed text-[#251C2D] sm:text-lg"
                  style={{ fontFamily: 'var(--font-comic-body)' }}
                >
                  {COMIC_DATA.heroSub}
                </p>
              </SpeechBubble>
            </div>

            <div className="hero-pop mt-8 flex flex-wrap items-center gap-4">
              <ComicButton href="#contact" bg="#F47735" className="text-lg sm:text-xl">
                <Zap className="h-5 w-5" />
                Register Now!
              </ComicButton>
              <ComicButton href="#about" bg="#FFD35A" className="text-lg sm:text-xl">
                Read Issue #01
                <ArrowDown className="h-5 w-5" />
              </ComicButton>
            </div>
          </div>

          {/* Central Mascot Cover Panel */}
          <div className="relative flex justify-center lg:col-span-5">
            <div className="hero-float absolute -right-2 -top-6 z-20 rotate-12">
              <ActionBurst text="24H!" bg="#FFD35A" />
            </div>
            <ComicPanel bg="#B79AE8" className="hero-pop rotate-2 p-6 sm:p-8" shadow="10px 10px 0px #251C2D">
              <HalftoneBackground dotColor="#251C2D" opacity={0.12} />
              <div className="relative z-10">
                <MascotHeroIllustration />
              </div>
            </ComicPanel>
          </div>
        </div>
      </div>
    </section>
  )
}
