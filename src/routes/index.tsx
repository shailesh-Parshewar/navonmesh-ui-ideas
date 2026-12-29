import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Car, Sparkles } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: IdeasHub,
})

const IDEAS = [
  {
    to: '/idea-1' as const,
    badge: 'IDEA 01 • VARIATION A',
    title: 'First-Person Drive (Highway Emerald)',
    description:
      'Slick hero banner with developer-on-laptop artwork, first-person cockpit with turning steering wheel, classic emerald highway signboards, and warm amber ₹1,75,000 prize showcase.',
    tags: ['Highway Emerald', 'Amber Accents', 'First-Person'],
    status: 'Ready',
  },
  {
    to: '/idea-1-sky' as const,
    badge: 'IDEA 01 • VARIATION B',
    title: 'First-Person Drive (Cool Slate-Blue)',
    description:
      'Same first-person cockpit & overhead signboard experience styled in a lighter twilight slate-blue and sky-cyan palette.',
    tags: ['Slate-Blue', 'Sky Cyan', 'First-Person'],
    status: 'Ready',
  },
  {
    to: '/idea-2' as const,
    badge: 'IDEA 02 • 3D WORLD',
    title: 'The Mirror Desk (3D Scroll Experience)',
    description:
      'Stylized Three.js / R3F 3D workspace: zoom through a magnifying glass into a mirrored desk, explore the 4-milestone adventure chart, and tilt up to the wall noticeboard for prizes, problem sets & contact.',
    tags: ['Three.js + R3F', 'GSAP ScrollTrigger', '9 Scenes'],
    status: 'Ready',
  },
  {
    to: '/idea-3' as const,
    badge: 'IDEA 03 • COMIC BOOK',
    title: 'Interactive Comic Book Issue #01',
    description:
      'Indie comic-book aesthetic with Bangers & Barlow Condensed typography, halftone dots, speech bubbles, custom vector illustrations, GSAP ScrollTrigger reveals, and ₹1,75,000 starburst reveal.',
    tags: ['Comic Book', 'GSAP ScrollTrigger', 'Custom SVGs'],
    status: 'Ready',
  },
  {
    to: '/idea-4' as const,
    badge: 'IDEA 04 • DUNE SCI-FI',
    title: 'Survive the Desert (Shai-Hulud 3D)',
    description:
      'Cinematic Dune-inspired desert expedition with Orbitron/Rajdhani HUD, Blender-rigged & animated Shai-Hulud sandworm, brutalist monoliths, sandstorm particles, and ₹1,75,000 reward.',
    tags: ['Three.js + Blender Rig', '5 NLA Clips', '7 Stages'],
    status: 'Ready',
  },
  {
    to: '/idea-5' as const,
    badge: 'IDEA 05 • 3D COMIC BOOK',
    title: 'Navonmesh 2027 (3D Graphic Novel)',
    description:
      'Floating Three.js 3D comic book with curved turning pages, 2.5D pop-up ink panels, newsprint & India-ink aesthetic, track filter modal, zig-zag timeline, and collector prize cards.',
    tags: ['Three.js Book Engine', '2.5D Pop-Up', 'Keyboard + Scroll'],
    status: 'Ready',
  },
  {
    to: '/idea-6' as const,
    badge: 'IDEA 06 • MINECRAFT 3D',
    title: 'Voxel Adventure (Overworld to The End)',
    description:
      'Cinematic Minecraft-inspired 3D journey from Overworld Nether Portal through Nether Bastion & lava milestones, 12-Eye Stronghold, and rigged Ender Dragon in The End.',
    tags: ['Blender Voxel GLBs', 'Procedural VoxelText', 'GSAP ScrollTrigger'],
    status: 'Ready',
  },
  {
    to: '/idea-7' as const,
    badge: 'IDEA 07 • NEW SUPER MARIO',
    title: 'Scroll-Scripted Mario World 1-1',
    description:
      'Scroll-driven New Super Mario Bros.-styled experience with Super Mario sprites, scripted pipe jumps, ? Mystery Box prize unlock, and Castle Flagpole problem statements.',
    tags: ['GSAP ScrollTrigger', 'Scripted Mario', 'World 1-1'],
    status: 'Ready',
  },
]

function IdeasHub() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0B131E] px-6 py-16 text-slate-50">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-emerald-500/12 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-5xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-[#122232] px-3.5 py-1.5 font-mono text-xs font-bold tracking-wider text-emerald-300">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          NAVONMESH 2026 • UI EXPLORATION LAB
        </div>

        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Navonmesh UI Ideas
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-300">
          Route-separated prototypes for the 24-hour hackathon website. Pick an idea below to inspect the live layout, interactions, and scroll animations before finalizing in Figma.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/banners"
            className="inline-flex items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/15 px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-amber-300 transition hover:bg-amber-500/25"
          >
            <Sparkles className="h-4 w-4" />
            VIEW CONCEPT BANNERS (ALL 7 IDEAS)
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Ideas Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {IDEAS.map((idea) => (
            <Link
              key={idea.to}
              to={idea.to}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-700/70 bg-[#121F2F]/90 p-7 transition hover:border-emerald-400/60 hover:bg-[#16263A]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[#1A2D42] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-emerald-300">
                    {idea.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-400">
                    <Car className="h-3.5 w-3.5" />
                    {idea.status}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-2xl font-bold text-white group-hover:text-emerald-200">
                  {idea.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {idea.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-700/60 pt-5">
                <div className="flex flex-wrap gap-2">
                  {idea.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#0B131E] px-2.5 py-1 text-[11px] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 transition group-hover:translate-x-1 group-hover:text-white">
                  Open
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}

          {/* Placeholder for next idea */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/70 bg-[#0E1826]/60 p-7 text-center">
            <span className="font-mono text-xs font-bold tracking-wider text-slate-500">
              IDEA 02 • NEXT
            </span>
            <p className="mt-2 text-sm text-slate-400">
              Ready for your next UI concept as a new TanStack Router route (<code className="font-mono text-emerald-300">/idea-2</code>).
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
