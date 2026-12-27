import { useEffect, useRef } from 'react'
import { BookSceneEngine } from '../lib/scene/BookSceneEngine'

interface ComicBookCanvasProps {
  activePage: number
  pointer: { x: number; y: number }
  reducedMotion: boolean
  onPageRequest: (page: number) => void
  onWebglError: () => void
}

export function ComicBookCanvas({
  activePage,
  pointer,
  reducedMotion,
  onPageRequest,
  onWebglError,
}: ComicBookCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const engineRef = useRef<BookSceneEngine | null>(null)
  const onPageRequestRef = useRef(onPageRequest)
  onPageRequestRef.current = onPageRequest

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    let engine: BookSceneEngine | null = null
    try {
      engine = new BookSceneEngine(el, reducedMotion, (page) => {
        onPageRequestRef.current(page)
      })
      engineRef.current = engine
      engine.start()
    } catch {
      onWebglError()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true
        engine?.setPaused(!visible)
      },
      { threshold: 0.05 }
    )
    observer.observe(el)

    const onVisibility = () => {
      engine?.setPaused(document.hidden)
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      observer.disconnect()
      engine?.dispose()
      engineRef.current = null
    }
  }, [reducedMotion, onWebglError])

  useEffect(() => {
    engineRef.current?.setTargetPage(activePage)
  }, [activePage])

  useEffect(() => {
    engineRef.current?.setPointer(pointer.x, pointer.y)
  }, [pointer])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 cursor-pointer"
    />
  )
}
