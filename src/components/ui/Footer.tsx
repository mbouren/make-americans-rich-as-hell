import Link from 'next/link'
import { BarChart2, GitBranch } from 'lucide-react'
import { PILLARS } from '@/lib/utils'

const PILLAR_KEYS = ['affordable', 'competent', 'opportunity', 'stability'] as const

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-3">
              <BarChart2 size={18} className="text-blue-600" />
              Project 2029
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Market-realist policy analysis grounded in peer-reviewed research, economic data, and documented real-world outcomes.
            </p>
          </div>

          <div className="md:col-span-2 grid grid-cols-2 gap-6">
            {PILLAR_KEYS.map((key) => {
              const pillar = PILLARS[key]
              return (
                <div key={key}>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-2">
                    {pillar.shortLabel}
                  </h4>
                  <Link
                    href={`/pillar/${key}`}
                    className="text-sm text-slate-600 hover:text-blue-600 transition-colors block mb-1 font-medium"
                  >
                    {pillar.label}
                  </Link>
                  <p className="text-xs text-slate-400">{pillar.tagline}</p>
                </div>
              )
            })}
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-3">Contribute</h4>
            <p className="text-sm text-slate-500 mb-3">
              All content is open source. Suggest edits, add sources, or propose new articles
              via GitHub. Section owners approve all merges.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              <GitBranch size={14} />
              View on GitHub
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-400">
          <span>© 2026 Project 2029. Content licensed under CC BY 4.0.</span>
          <span>
            Built with{' '}
            <a href="https://nextjs.org" className="hover:text-slate-600">Next.js</a>
            {' '}· Hosted on{' '}
            <a href="https://vercel.com" className="hover:text-slate-600">Vercel</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
