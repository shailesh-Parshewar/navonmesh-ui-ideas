import { COMIC_DATA } from '../data/comicData'
import { ComicPanel, HalftoneBackground, SpeechBubble } from './ComicPrimitives'

export function AboutSection() {
  const { about } = COMIC_DATA

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b-[4px] border-[#251C2D] bg-[#B79AE8] px-5 py-20 sm:px-10"
    >
      <HalftoneBackground dotColor="#251C2D" opacity={0.09} />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Narrative Header */}
        <div className="mb-10 inline-block -rotate-1 border-[3px] border-[#251C2D] bg-[#FFD35A] px-4 py-1.5 shadow-[4px_4px_0px_#251C2D]">
          <span
            className="text-lg font-extrabold uppercase tracking-wider text-[#251C2D]"
            style={{ fontFamily: 'var(--font-comic-heading)' }}
          >
            {about.introCaption}
          </span>
        </div>

        {/* Irregular Asymmetric Comic Page Grid (NOT 3 equal cards!) */}
        <div className="grid gap-6 md:grid-cols-12">
          {/* Wide Left Intro Panel */}
          <ComicPanel bg="#FFF1D6" className="comic-panel-reveal p-6 md:col-span-7 sm:p-8">
            <SpeechBubble bg="#FFD35A" className="mb-5 inline-block">
              <span
                className="text-xl font-extrabold uppercase tracking-wide"
                style={{ fontFamily: 'var(--font-comic-heading)' }}
              >
                {about.introBubble}
              </span>
            </SpeechBubble>
            <p
              className="text-lg font-medium leading-relaxed text-[#251C2D] sm:text-xl"
              style={{ fontFamily: 'var(--font-comic-body)' }}
            >
              {about.introText}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {['24 HOURS', '2–4 SQUAD', '6 TRACKS', 'LIVE DEMOS'].map((tag) => (
                <span
                  key={tag}
                  className="border-[2.5px] border-[#251C2D] bg-[#F47735] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#251C2D] shadow-[3px_3px_0px_#251C2D]"
                  style={{ fontFamily: 'var(--font-comic-heading)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </ComicPanel>

          {/* Tall Right Purpose Panel */}
          <ComicPanel bg="#F47735" className="comic-panel-reveal rotate-1 p-6 md:col-span-5 sm:p-8">
            <div className="inline-block border-[2.5px] border-[#251C2D] bg-[#FFF1D6] px-3 py-1 text-sm font-extrabold uppercase tracking-wider text-[#251C2D]">
              {about.purposeBubble}
            </div>
            <p
              className="mt-4 text-base font-bold leading-relaxed text-[#251C2D] sm:text-lg"
              style={{ fontFamily: 'var(--font-comic-body)' }}
            >
              {about.purposeText}
            </p>
          </ComicPanel>

          {/* Bottom-Left Squad Panel */}
          <ComicPanel bg="#FFD35A" className="comic-panel-reveal -rotate-1 p-6 md:col-span-5 sm:p-7">
            <div
              className="text-2xl font-extrabold uppercase text-[#251C2D]"
              style={{ fontFamily: 'var(--font-comic-heading)' }}
            >
              {about.whoCaption}
            </div>
            <p
              className="mt-2.5 text-base font-medium leading-relaxed text-[#251C2D]"
              style={{ fontFamily: 'var(--font-comic-body)' }}
            >
              {about.whoText}
            </p>
          </ComicPanel>

          {/* Bottom-Right Expect Panel */}
          <ComicPanel bg="#FFF1D6" className="comic-panel-reveal p-6 md:col-span-7 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <SpeechBubble bg="#B79AE8" tailSide="bottom-right" className="mb-4 inline-block">
                  <span
                    className="text-lg font-extrabold uppercase tracking-wide"
                    style={{ fontFamily: 'var(--font-comic-heading)' }}
                  >
                    {about.expectBubble}
                  </span>
                </SpeechBubble>
                <p
                  className="text-base font-medium leading-relaxed text-[#251C2D] sm:text-lg"
                  style={{ fontFamily: 'var(--font-comic-body)' }}
                >
                  {about.expectText}
                </p>
              </div>
              <div
                className="shrink-0 -rotate-3 border-[3px] border-[#251C2D] bg-[#FFD35A] px-5 py-4 text-center shadow-[4px_4px_0px_#251C2D]"
                style={{ fontFamily: 'var(--font-comic-hero)' }}
              >
                <div className="text-4xl text-[#251C2D]">24H</div>
                <div className="text-sm tracking-wider text-[#251C2D]">NON-STOP!</div>
              </div>
            </div>
          </ComicPanel>
        </div>
      </div>
    </section>
  )
}
