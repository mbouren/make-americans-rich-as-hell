'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, BarChart2, ChevronDown } from 'lucide-react'
import { PILLARS, cn } from '@/lib/utils'

const PILLAR_KEYS = ['affordable', 'competent', 'opportunity', 'stability'] as const

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-slate-900 hover:text-blue-600 transition-colors shrink-0"
        >
          <BarChart2 size={20} className="text-blue-600" />
          <span className="hidden sm:inline">Project 2029</span>
          <span className="sm:hidden">P2029</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
          {PILLAR_KEYS.map((key) => {
            const pillar = PILLARS[key]
            const isActive = pathname.startsWith(`/pillar/${key}`)
            return (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => setActiveDropdown(key)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={`/pillar/${key}`}
                  className={cn(
                    'flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'text-blue-600 bg-slate-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  )}
                >
                  {pillar.shortLabel}
                  <ChevronDown size={12} className="text-slate-400" />
                </Link>

                {activeDropdown === key && (
                  <div className="absolute top-full left-0 mt-1 w-72 bg-white border border-slate-200 rounded-xl shadow-lg p-4 z-50">
                    <div className="text-xs font-bold uppercase tracking-wider mb-1 text-blue-600">
                      {pillar.label}
                    </div>
                    <p className="text-xs text-slate-500 mb-3 leading-relaxed">{pillar.tagline}</p>
                    <Link
                      href={`/pillar/${key}`}
                      className="text-xs font-semibold flex items-center gap-1 text-blue-600 hover:opacity-80 transition-colors"
                    >
                      Explore all articles →
                    </Link>
                  </div>
                )}
              </div>
            )
          })}
          <Link
            href="/policies"
            className={cn(
              'px-3 py-1.5 rounded-md text-sm transition-colors',
              pathname === '/policies'
                ? 'text-slate-900 font-medium bg-slate-100'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            )}
          >
            All Policies
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Contribute
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden p-2 -mr-1" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-3 space-y-1">
            {PILLAR_KEYS.map((key) => {
              const pillar = PILLARS[key]
              return (
                <Link
                  key={key}
                  href={`/pillar/${key}`}
                  className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <span className="text-sm font-semibold text-blue-600">{pillar.shortLabel}</span>
                  <span className="text-xs text-slate-400 mt-0.5">{pillar.tagline}</span>
                </Link>
              )
            })}
            <div className="pt-2 border-t border-slate-100 mt-2">
              <Link
                href="/policies"
                className="block px-3 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg"
                onClick={() => setOpen(false)}
              >
                All Policies
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-1 px-3 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg text-center hover:bg-blue-700"
              >
                Contribute on GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
