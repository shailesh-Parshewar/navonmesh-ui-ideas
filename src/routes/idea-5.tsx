import { createFileRoute, Link } from '@tanstack/react-router'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { ComicBookCanvas } from '../comic3d/components/ComicBookCanvas'
import { ComicSpreads } from '../comic3d/components/ComicSpreads'
import { COMIC_PAGES } from '../comic3d/data/event'

export const Route = createFileRoute('/idea-5')({
  component: IdeaFiveComic3D,
})

function IdeaFiveComic3D() {
  const [activePage, setActivePage] = useState(0)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const [webglFailed, setWebglFailed] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const wheelLockRef = useRef(0)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return
      }
      if (e.key === 'ArrowRight') {
        setActivePage((p) => Math.min(COMIC_PAGES.length - 1, p + 1))
      } else if (e.key === 'ArrowLeft') {
        setActivePage((p) => Math.max(0, p - 1))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    const now = performance.now()
    if (now - wheelLockRef.current < 480) return
    if (Math.abs(e.deltaY) < 28) return
    wheelLockRef.current = now
    if (e.deltaY > 0) {
      setActivePage((p) => Math.min(COMIC_PAGES.length - 1, p + 1))
    } else {
      setActivePage((p) => Math.max(0, p - 1))
    }
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1
    const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1
    setPointer({ x: nx, y: ny })
  }, [])

  const handleWebglError = useCallback(() => {
    setWebglFailed(true)
  }, [])

  return (
    <div
      onWheel={handleWheel}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden bg-[#0B0E14] text-[#111111]"
    >
      {/* Minimal corner Hub link only — zero floating text over the 3D book */}
      <Link
        to="/"
        className="fixed top-3 left-3 z-40 inline-flex items-center gap-1.5 border-[3px] border-[#111111] bg-[#F4B942] px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-bold uppercase text-[#111111] shadow-[3px_3px_0_#111111] transition-transform hover:-translate-y-0.5"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        HUB
      </Link>

      {/* Primary Attraction: Full-Viewport Interactive 3D Comic Book */}
      {!webglFailed ? (
        <ComicBookCanvas
          activePage={activePage}
          pointer={pointer}
          reducedMotion={reducedMotion}
          onPageRequest={setActivePage}
          onWebglError={handleWebglError}
        />
      ) : (
        <ComicSpreads
          activePage={activePage}
          pointer={pointer}
          reducedMotion={reducedMotion}
          onSelectPage={setActivePage}
          onOpenIssue={() => setActivePage(1)}
          onGoToRegisterPanel={() => setActivePage(4)}
        />
      )}
    </div>
  )
}
