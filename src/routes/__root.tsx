import { createRootRoute, Link, Outlet, useRouterState } from '@tanstack/react-router'
import { Layers } from 'lucide-react'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isHub = pathname === '/'

  return (
    <div className="min-h-screen bg-[#0B131E] text-slate-50">
      <Outlet />

      {/* Floating Idea Switcher Pill — stays out of the way of full-bleed prototypes */}
      {!isHub && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-[#12202E]/90 px-3.5 py-2 text-xs font-medium text-slate-200 shadow-xl shadow-slate-950/50 backdrop-blur-md">
          <Layers className="h-3.5 w-3.5 text-emerald-400" />
          <Link
            to="/idea-1"
            className={`transition ${pathname === '/idea-1' ? 'font-semibold text-emerald-300' : 'text-slate-400 hover:text-white'}`}
          >
            1A
          </Link>
          <span className="text-slate-600">/</span>
          <Link
            to="/idea-1-sky"
            className={`transition ${pathname === '/idea-1-sky' ? 'font-semibold text-sky-300' : 'text-slate-400 hover:text-white'}`}
          >
            1B
          </Link>
          <span className="text-slate-600">/</span>
          <Link
            to="/idea-2"
            className={`transition ${pathname === '/idea-2' ? 'font-semibold text-orange-300' : 'text-slate-400 hover:text-white'}`}
          >
            2: Mirror
          </Link>
          <span className="text-slate-600">/</span>
          <Link
            to="/idea-3"
            className={`transition ${pathname === '/idea-3' ? 'font-semibold text-amber-300' : 'text-slate-400 hover:text-white'}`}
          >
            3: Comic
          </Link>
          <span className="text-slate-600">/</span>
          <Link
            to="/idea-4"
            className={`transition ${pathname === '/idea-4' ? 'font-semibold text-[#D6B77D]' : 'text-slate-400 hover:text-white'}`}
          >
            4: Desert
          </Link>
          <span className="text-slate-600">•</span>
          <Link
            to="/"
            className="text-slate-200 transition hover:text-white"
          >
            All Ideas
          </Link>
        </div>
      )}
    </div>
  )
}
