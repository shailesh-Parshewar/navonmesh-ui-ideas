import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { COMIC_DATA, type ComicCategory } from '../data/comicData'
import { CategoryIllustration } from './ComicIllustrations'
import { ActionBurst, ComicPanel, HalftoneBackground } from './ComicPrimitives'

function CategoryPanel({
  category,
  index,
  isExpanded,
  onToggle,
}: {
  category: ComicCategory
  index: number
  isExpanded: boolean
  onToggle: () => void
}) {
  const tiltClass = index % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1'
  const colSpan = index === 0 || index === 5 ? 'md:col-span-7' : 'md:col-span-5'

  return (
    <div className={`category-panel-item relative ${colSpan}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className={`group block w-full text-left transition-transform duration-200 hover:-translate-y-1.5 ${tiltClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#251C2D]`}
      >
        <ComicPanel bg={isExpanded ? '#FFD35A' : '#FFF1D6'} className="p-6 sm:p-7">
          {/* Sticker-like illustration extending past panel boundary */}
          <div className="absolute -top-6 right-5 z-20 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
            <CategoryIllustration id={category.id} />
          </div>

          {/* Hover Action Burst */}
          <div className="pointer-events-none absolute -left-5 -top-7 z-20 scale-75 opacity-0 transition-all duration-150 group-hover:scale-90 group-hover:opacity-100">
            <ActionBurst text={category.burstWord} bg={category.accent} />
          </div>

          <div className="pr-16">
            <span
              className="inline-block border-[2px] border-[#251C2D] px-2 py-0.5 text-xs font-extrabold tracking-widest text-[#251C2D]"
              style={{ backgroundColor: category.accent, fontFamily: 'var(--font-comic-heading)' }}
            >
              TRACK {category.number}
            </span>
            <h3
              className="mt-2.5 text-3xl font-extrabold uppercase leading-tight text-[#251C2D]"
              style={{ fontFamily: 'var(--font-comic-heading)' }}
            >
              {category.title}
            </h3>
            <p
              className="mt-1.5 text-sm font-medium text-[#251C2D]/90 sm:text-base"
              style={{ fontFamily: 'var(--font-comic-body)' }}
            >
              {category.description}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t-[2.5px] border-dashed border-[#251C2D]/40 pt-3">
            <span
              className="text-xs font-extrabold uppercase tracking-wider text-[#251C2D]"
              style={{ fontFamily: 'var(--font-comic-heading)' }}
            >
              {isExpanded ? 'Hide Problem Statements' : `Tap to Reveal ${category.statements.length} Statements`}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-[#251C2D] transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            />
          </div>

          {isExpanded && (
            <div className="mt-4 space-y-2.5 border-t-[3px] border-[#251C2D] pt-4">
              {category.statements.map((st) => (
                <div
                  key={st.code}
                  className="border-[2.5px] border-[#251C2D] bg-[#FFF1D6] p-3 shadow-[3px_3px_0px_#251C2D]"
                >
                  <div
                    className="text-xs font-extrabold uppercase tracking-wider text-[#F47735]"
                    style={{ fontFamily: 'var(--font-comic-heading)' }}
                  >
                    {st.code} • {st.title}
                  </div>
                  <p
                    className="mt-1 text-xs font-medium text-[#251C2D] sm:text-sm"
                    style={{ fontFamily: 'var(--font-comic-body)' }}
                  >
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </ComicPanel>
      </button>
    </div>
  )
}

export function CategoryGrid() {
  const [expandedId, setExpandedId] = useState<string | null>(COMIC_DATA.categories[0].id)

  return (
    <section
      id="categories"
      className="relative overflow-hidden border-b-[4px] border-[#251C2D] bg-[#FFF1D6] px-5 py-24 sm:px-10"
    >
      <HalftoneBackground dotColor="#251C2D" opacity={0.07} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-14">
          <span
            className="inline-block border-[2.5px] border-[#251C2D] bg-[#B79AE8] px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-[#251C2D] shadow-[3px_3px_0px_#251C2D]"
            style={{ fontFamily: 'var(--font-comic-heading)' }}
          >
            CHAPTER 03: CHOOSE YOUR MISSION
          </span>
          <h2
            className="mt-3 text-5xl tracking-wide text-[#251C2D] sm:text-6xl"
            style={{ fontFamily: 'var(--font-comic-hero)' }}
          >
            PROBLEM CATEGORIES
          </h2>
        </div>

        {/* Varied 12-column organic panel grid */}
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-12">
          {COMIC_DATA.categories.map((cat, idx) => (
            <CategoryPanel
              key={cat.id}
              category={cat}
              index={idx}
              isExpanded={expandedId === cat.id}
              onToggle={() => setExpandedId(expandedId === cat.id ? null : cat.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
