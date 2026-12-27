import { ArrowLeft } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { COMIC_PAGES, EVENT_DATA } from '../data/event'

interface ComicHudProps {
  activePage: number
  onSelectPage: (page: number) => void
  onRegisterClick: () => void
  fallbackMode: boolean
}

export function ComicHud({
  activePage,
  onSelectPage,
  onRegisterClick,
}: ComicHudProps) {
  return (
    <header className="fixed top-3 left-3 right-3 z-40 mx-auto flex max-w-6xl items-center justify-between gap-2 px-1">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 border-[3px] border-[#111111] bg-[#F4B942] px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-bold uppercase tracking-wider text-[#111111] shadow-[3px_3px_0_#111111] transition-transform hover:-translate-y-0.5"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        HUB
      </Link>

      {/* Bookmarks / Issue Tabs */}
      <nav aria-label="Comic pages" className="hidden items-center gap-1 sm:flex">
        {COMIC_PAGES.map((page) => {
          const isActive = page.id === activePage
          return (
            <button
              key={page.key}
              type="button"
              onClick={() => onSelectPage(page.id)}
              className={`border-[2.5px] border-[#111111] px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] font-bold uppercase tracking-wide transition-transform ${
                isActive
                  ? 'bg-[#00A8E8] text-[#111111] shadow-[3px_3px_0_#111111] -translate-y-0.5'
                  : 'bg-[#F4EFE6] text-[#111111] hover:bg-[#F4B942]'
              }`}
            >
              {page.label}
            </button>
          )
        })}
      </nav>

      <button
        type="button"
        onClick={onRegisterClick}
        className="border-[3px] border-[#111111] bg-[#E63946] px-3 py-1 font-['Bangers'] text-base tracking-wider text-[#F4EFE6] shadow-[3px_3px_0_#111111] transition-transform hover:-translate-y-0.5"
        title={EVENT_DATA.issueTag}
      >
        REGISTER!
      </button>
    </header>
  )
}
