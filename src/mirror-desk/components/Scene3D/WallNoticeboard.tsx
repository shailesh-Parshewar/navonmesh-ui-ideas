import { Html, RoundedBox, useTexture } from '@react-three/drei'
import { useEffect, useState } from 'react'
import * as THREE from 'three'
import { EVENT_DATA } from '../../data/eventData'
import { SCENE_JUMP_PROGRESS, type MirrorDeskState } from '../../timeline/scrollTimeline'

/**
 * Wall-mounted cork noticeboard using real CC0 cork PBR textures.
 * No solid paper background; overhead gallery light illuminates the board when zoomed in.
 */
export function WallNoticeboard({
  uiState,
  onJumpTo,
}: {
  uiState: MirrorDeskState
  onJumpTo: (progress: number) => void
}) {
  const corkTextures = useTexture({
    map: '/textures/cork_diff.jpg',
    normalMap: '/textures/cork_nor.jpg',
  })

  useEffect(() => {
    for (const tex of Object.values(corkTextures)) {
      tex.wrapS = THREE.RepeatWrapping
      tex.wrapT = THREE.RepeatWrapping
      tex.repeat.set(2, 1.4)
      tex.anisotropy = 8
    }
    corkTextures.map.colorSpace = THREE.SRGBColorSpace
  }, [corkTextures])

  const [expandedCatId, setExpandedCatId] = useState<string | null>(
    EVENT_DATA.categories[0].id,
  )

  const showBoardContent = uiState.scene >= 7

  return (
    <group position={[0, 3.55, -5.85]} visible={uiState.mirrorFactor >= 0.5}>
      {/* Overhead Warm Light Source Above the Board */}
      <pointLight
        position={[0, 2.65, 1.85]}
        color="#FFE4B5"
        intensity={uiState.scene >= 6 ? 9.5 : 1.5}
        distance={14}
        decay={1.4}
      />

      {/* Dark Oak Frame */}
      <RoundedBox args={[7.2, 4.3, 0.24]} radius={0.05} castShadow receiveShadow>
        <meshStandardMaterial color="#382216" roughness={0.82} />
      </RoundedBox>

      {/* Real Photographic Cork Backing (no solid paper bg overlay) */}
      <RoundedBox
        args={[6.6, 3.7, 0.06]}
        radius={0.02}
        position={[0, 0, 0.1]}
        receiveShadow
      >
        <meshStandardMaterial
          {...corkTextures}
          color="#785B46"
          normalScale={new THREE.Vector2(1.25, 1.25)}
          roughness={0.94}
        />
      </RoundedBox>

      {/* Brass Corner Pins */}
      {[
        [-3.05, 1.62],
        [3.05, 1.62],
        [-3.05, -1.62],
        [3.05, -1.62],
      ].map(([px, py], i) => (
        <mesh key={i} position={[px, py, 0.16]} castShadow>
          <sphereGeometry args={[0.06, 14, 14]} />
          <meshStandardMaterial color="#B87A32" roughness={0.35} metalness={0.65} />
        </mesh>
      ))}

      {/* On-Board Written Content Directly Over Cork */}
      {showBoardContent && (
        <Html
          transform
          position={[0, 0, 0.16]}
          scale={0.16}
          style={{
            pointerEvents: 'auto',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <div
            className="relative h-[530px] w-[920px] select-none p-8 text-[#FFF8EC] drop-shadow-[0_2px_8px_rgba(12,6,4,0.85)]"
            style={{ fontFamily: 'var(--font-carto-serif)' }}
          >
            {/* Scene 7: Prize Pool */}
            {uiState.posterOpacity > 0.02 && (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center"
                style={{ opacity: uiState.posterOpacity }}
              >
                <div
                  className="text-xs font-bold uppercase tracking-[0.25em] text-[#FCD34D]"
                  style={{ fontFamily: 'var(--font-typewriter)' }}
                >
                  {EVENT_DATA.prizePool.subtitle}
                </div>
                <div
                  className="mt-3 text-8xl font-bold tracking-tight text-[#FFFBF2]"
                  style={{ fontFamily: 'var(--font-carto-display)' }}
                >
                  {EVENT_DATA.prizePool.total}
                </div>
                <div className="mt-6 grid w-full max-w-2xl grid-cols-4 gap-3 border-t-2 border-[#FCD34D]/45 pt-5">
                  {EVENT_DATA.prizePool.tiers.map((tier) => (
                    <div key={tier.label} className="border-r border-[#FCD34D]/25 last:border-r-0">
                      <div
                        className="text-[11px] font-bold uppercase text-[#FDE6C4]"
                        style={{ fontFamily: 'var(--font-typewriter)' }}
                      >
                        {tier.label}
                      </div>
                      <div
                        className="mt-1 text-xl font-bold text-[#FCD34D]"
                        style={{ fontFamily: 'var(--font-carto-display)' }}
                      >
                        {tier.amount}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Scene 8: Problem Set Categories Written Directly on Board */}
            {uiState.categoriesOpacity > 0.02 && (
              <div
                className="absolute inset-0 flex flex-col justify-between p-8"
                style={{ opacity: uiState.categoriesOpacity }}
              >
                <div className="flex items-end justify-between border-b-2 border-[#FCD34D]/40 pb-2">
                  <div>
                    <div
                      className="text-xs font-bold uppercase tracking-widest text-[#FCD34D]"
                      style={{ fontFamily: 'var(--font-typewriter)' }}
                    >
                      PROBLEM SET ARCHIVE
                    </div>
                    <h2
                      className="text-3xl font-bold text-[#FFFBF2]"
                      style={{ fontFamily: 'var(--font-carto-display)' }}
                    >
                      Select a Track to Read Statements
                    </h2>
                  </div>
                  <span
                    className="text-xs text-[#FDE6C4]/90"
                    style={{ fontFamily: 'var(--font-typewriter)' }}
                  >
                    Click any card on the board
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {EVENT_DATA.categories.map((cat) => {
                    const isOpen = expandedCatId === cat.id
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setExpandedCatId(isOpen ? null : cat.id)}
                        className={`rounded border p-3.5 text-left backdrop-blur-[2px] transition ${
                          isOpen
                            ? 'border-[#FCD34D] bg-[#2D1A10]/65'
                            : 'border-[#FDE6C4]/35 bg-[#1F120B]/45 hover:border-[#FCD34D]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className="text-lg font-bold text-[#FFFBF2]"
                            style={{ fontFamily: 'var(--font-carto-display)' }}
                          >
                            {cat.title}
                          </span>
                          <span
                            className="text-[11px] font-bold text-[#FCD34D]"
                            style={{ fontFamily: 'var(--font-typewriter)' }}
                          >
                            {isOpen ? 'OPEN' : 'READ →'}
                          </span>
                        </div>
                        <div className="text-sm italic text-[#F5E6C8]/90">{cat.tagline}</div>

                        {isOpen && (
                          <div className="mt-2.5 space-y-1.5 border-t border-[#FCD34D]/30 pt-2">
                            {cat.statements.map((st) => (
                              <div key={st.code} className="text-sm leading-snug text-[#FFF8EC]">
                                <span
                                  className="text-xs font-bold text-[#FCD34D]"
                                  style={{ fontFamily: 'var(--font-typewriter)' }}
                                >
                                  {st.code}:
                                </span>{' '}
                                <span className="font-bold">{st.title}</span> —{' '}
                                <span className="text-[#F5E6C8]">{st.summary}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Scene 9: Contact Note Pinned on Board */}
            {uiState.contactOpacity > 0.02 && (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center"
                style={{ opacity: uiState.contactOpacity }}
              >
                <div
                  className="text-xs font-bold uppercase tracking-[0.22em] text-[#FCD34D]"
                  style={{ fontFamily: 'var(--font-typewriter)' }}
                >
                  ORGANIZING COMMITTEE
                </div>
                <h2
                  className="mt-2 text-4xl font-bold text-[#FFFBF2]"
                  style={{ fontFamily: 'var(--font-carto-display)' }}
                >
                  Join Navonmesh 2026
                </h2>
                <p className="mt-2 max-w-md text-base text-[#F5E6C8]">
                  For team inquiries, problem track questions, or sponsorship details, write directly to our committee desk.
                </p>

                <a
                  href={`mailto:${EVENT_DATA.contact.email}`}
                  className="mt-5 border-b-2 border-[#FCD34D] pb-0.5 text-lg font-bold text-[#FCD34D] hover:text-white"
                  style={{ fontFamily: 'var(--font-typewriter)' }}
                >
                  {EVENT_DATA.contact.email}
                </a>

                <div
                  className="mt-5 flex gap-5 text-xs font-bold uppercase tracking-wider text-[#FDE6C4]"
                  style={{ fontFamily: 'var(--font-typewriter)' }}
                >
                  {EVENT_DATA.contact.socials.map((s) => (
                    <a key={s.label} href={s.href} className="underline hover:text-[#FCD34D]">
                      {s.label}
                    </a>
                  ))}
                </div>

                <div
                  className="mt-7 flex gap-4"
                  style={{ fontFamily: 'var(--font-typewriter)' }}
                >
                  <button
                    type="button"
                    onClick={() => onJumpTo(SCENE_JUMP_PROGRESS.top)}
                    className="border-2 border-[#FDE6C4]/80 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#FFFBF2] transition hover:bg-[#FDE6C4] hover:text-[#241208]"
                  >
                    ↑ Return to Beginning
                  </button>
                  <a
                    href={EVENT_DATA.contact.registrationUrl}
                    className="bg-[#D97706] px-6 py-2 text-xs font-bold uppercase tracking-wider text-[#FFFBF2] transition hover:bg-[#F59E0B]"
                  >
                    Register Team →
                  </a>
                </div>
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  )
}
