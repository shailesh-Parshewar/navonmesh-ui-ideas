import { ArrowDown } from 'lucide-react'
import { EVENT_DATA } from '../data/eventData'
import { SCENE_JUMP_PROGRESS, type MirrorDeskState } from '../timeline/scrollTimeline'

interface MirrorDeskHUDProps {
  uiState: MirrorDeskState
  onJumpTo: (progress: number) => void
}

/**
 * Minimal persistent HUD:
 * - Discreet top navigation for direct section jumping
 * - Scene 1 scroll indicator
 * - Travel speed motion-streak vignette when sweeping across the parchment map
 * (All milestone, prize, problem-set, and contact details live directly on the 3D paper/board surfaces.)
 */
export function MirrorDeskHUD({ uiState, onJumpTo }: MirrorDeskHUDProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between">
      {/* Discreet Persistent Top Navigation */}
      <header className="pointer-events-auto flex items-center justify-between px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => onJumpTo(SCENE_JUMP_PROGRESS.top)}
          className="flex items-center gap-2.5 rounded-full border border-[#F7EBD7]/20 bg-[#1F142B]/80 px-3.5 py-1.5 text-left backdrop-blur-md transition hover:border-orange-400/50"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B8431B] text-xs font-bold text-[#FFF3E0]">
            N
          </span>
          <span className="font-display text-xs font-bold tracking-[0.18em] text-[#FFF3E0]">
            {EVENT_DATA.name}
          </span>
        </button>

        <nav
          aria-label="Scene navigation"
          className="hidden items-center gap-1 rounded-full border border-[#F7EBD7]/15 bg-[#1F142B]/80 p-1 text-xs font-medium text-[#F7EBD7]/85 backdrop-blur-md sm:flex"
        >
          {[
            { label: 'Timeline', p: SCENE_JUMP_PROGRESS.timeline },
            { label: 'Prizes', p: SCENE_JUMP_PROGRESS.prizes },
            { label: 'Problems', p: SCENE_JUMP_PROGRESS.problems },
            { label: 'Contact', p: SCENE_JUMP_PROGRESS.contact },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onJumpTo(item.p)}
              className="rounded-full px-3 py-1 transition hover:bg-orange-500/20 hover:text-orange-200"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <a
          href={EVENT_DATA.contact.registrationUrl}
          onClick={(e) => {
            e.preventDefault()
            onJumpTo(SCENE_JUMP_PROGRESS.contact)
          }}
          className="rounded-full bg-[#B8431B] px-4 py-1.5 text-xs font-semibold text-[#FFF3E0] shadow-md transition hover:bg-[#9E3114]"
        >
          Register
        </a>
      </header>

      {/* Scene 2 Lens Distortion Vignette */}
      {uiState.lensDistortion > 0.05 && (
        <div
          className="pointer-events-none fixed inset-0"
          style={{
            opacity: uiState.lensDistortion * 0.85,
            background:
              'radial-gradient(circle at center, transparent 26%, rgba(28, 16, 44, 0.76) 70%, rgba(14, 8, 22, 0.96) 100%)',
          }}
        />
      )}

      {/* Map Travel Speed-Up Peripheral Blur / Vignette */}
      {uiState.travelSpeed > 0.08 && (
        <div
          className="pointer-events-none fixed inset-0"
          style={{
            opacity: uiState.travelSpeed * 0.55,
            background:
              'radial-gradient(ellipse at center, transparent 48%, rgba(20, 12, 28, 0.65) 100%)',
          }}
        />
      )}

      {/* Scene 1 Opening Scroll Indicator */}
      <main className="relative flex flex-1 items-center justify-center px-4">
        {uiState.scene === 1 && (
          <div className="mt-72 flex flex-col items-center gap-2 text-center">
            <span className="rounded-full border border-[#5C3D2E]/30 bg-[#EFE0C4]/90 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#3B241A] shadow-sm backdrop-blur-sm">
              SCROLL TO LOOK THROUGH THE MIRROR
            </span>
            <ArrowDown className="h-4 w-4 animate-bounce text-[#B8431B]" />
          </div>
        )}
      </main>

      {/* Subtle Bottom Scene Indicator */}
      <footer className="pointer-events-none flex items-center justify-center pb-4">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#1F142B]/75 px-3 py-1 font-mono text-[10px] text-[#FFF3E0]/80 backdrop-blur-md">
          <span>SCENE {uiState.scene}/9</span>
          <span className="text-white/30">•</span>
          <span>{Math.round(uiState.progress * 100)}%</span>
        </div>
      </footer>
    </div>
  )
}
