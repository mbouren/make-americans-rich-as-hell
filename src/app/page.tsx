import Link from 'next/link'
import { allPolicies } from 'contentlayer/generated'
import PolicyCard from '@/components/ui/PolicyCard'
import { PILLARS, cn } from '@/lib/utils'
import { ArrowRight, ArrowUpRight, BookOpen, Database, BarChart2, GitBranch, Users } from 'lucide-react'

const PILLAR_KEYS = ['affordable', 'competent', 'opportunity', 'stability'] as const

const BROKEN_SYSTEM_STATS = [
  {
    value: '$40,000',
    label: 'Knee replacement in the U.S.',
    compare: '$6,000 in Germany',
    delta: '-85%',
    negative: true,
  },
  {
    value: '3–5 years',
    label: 'To get a building permit in California',
    compare: '8 weeks in Japan',
    delta: '30x longer',
    negative: true,
  },
  {
    value: '160M',
    label: 'Workers with employer-tied health insurance',
    compare: 'Zero in every other wealthy nation',
    delta: 'Unique to U.S.',
    negative: true,
  },
]

export default function HomePage() {
  const publishedPolicies = allPolicies.filter((p) => p.status === 'published')
  const featuredPolicies = publishedPolicies.slice(0, 3)

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="text-white"
        style={{ backgroundColor: '#0a0f1a', backgroundImage: 'radial-gradient(ellipse at 50% -20%, rgba(37,99,235,0.15) 0%, transparent 65%)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-5">
              The Pragmatic Center · Evidence-Based · Non-Partisan
            </p>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
              Policy, explained{' '}
              <span className="text-blue-400">without the bullshit.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-8 max-w-2xl">
              A market-realist roadmap to lower your costs, fix the basics, and restore the
              freedom to build your own future.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/policies"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Browse All Policies
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/8 hover:bg-white/12 text-white font-medium px-6 py-3 rounded-lg transition-colors border border-white/15"
              >
                <GitBranch size={16} />
                Contribute on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Broken System Metrics ── */}
      <section className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">The Problem</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            The engine is clogged.
          </h2>
          <p className="text-gray-500 mb-10 max-w-xl leading-relaxed">
            Decades of regulatory capture, rent-seeking, and demand subsidies that inflate prices
            instead of fixing supply. Here is what it costs you.
          </p>

          {/* Tremor-style metric grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-gray-200 rounded-xl overflow-hidden ring-1 ring-black/5">
            {BROKEN_SYSTEM_STATS.map((s) => (
              <div key={s.value} className="bg-white px-6 py-6">
                <div className="text-3xl font-bold text-gray-900 tabular-nums mb-1.5">{s.value}</div>
                <div className="text-sm font-medium text-gray-700 mb-1">{s.label}</div>
                <div className="text-xs text-gray-400">{s.compare}</div>
                <div className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                  {s.delta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Four Pillars ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">The Framework</p>
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Four things we're fixing.</h2>
        <p className="text-gray-500 max-w-xl leading-relaxed mb-12">
          Everything on this site falls under one of these four pillars. Ranked by evidence,
          sorted by what actually moves the needle.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PILLAR_KEYS.map((key) => {
            const pillar = PILLARS[key]
            const articleCount = allPolicies.filter((p) => pillar.categories.includes(p.category)).length

            return (
              <Link
                key={key}
                href={`/pillar/${key}`}
                className="group bg-white ring-1 ring-black/5 rounded-xl overflow-hidden hover:shadow-md hover:ring-black/10 transition-all duration-200"
              >
                <div className="p-7">
                  <p className="text-xs font-bold uppercase tracking-widest mb-2 text-blue-600">
                    {pillar.shortLabel}
                  </p>
                  <h3 className="text-lg font-bold text-gray-900 leading-snug mb-1 group-hover:text-gray-700 transition-colors">
                    {pillar.label}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">{pillar.tagline}</p>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">{pillar.description}</p>

                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-3xl font-bold tabular-nums text-blue-600">{pillar.stat}</div>
                      <div className="text-xs text-gray-400 mt-0.5 max-w-[180px] leading-snug">{pillar.statLabel}</div>
                    </div>
                    <div className="flex items-center gap-1 text-sm font-semibold text-blue-600">
                      {articleCount} article{articleCount !== 1 ? 's' : ''}
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* ── Reading levels ── */}
      <section className="border-y border-gray-100 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">How It Works</p>
            <h2 className="text-xl font-bold text-gray-900">Every article, three depths.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {[
              {
                icon: BookOpen,
                color: 'text-blue-500',
                title: 'Plain English',
                label: '2-min read',
                body: 'Charts and numbers first. Plain language. Written for your kitchen table, not a think-tank conference.',
              },
              {
                icon: BarChart2,
                color: 'text-emerald-500',
                title: 'Policy Wonk',
                label: '10-min read',
                body: 'Full mechanisms, international comparisons, real tradeoffs, and what happened when other countries tried it.',
              },
              {
                icon: Database,
                color: 'text-violet-500',
                title: 'Deep Dive',
                label: 'Academic level',
                body: 'Primary citations, methodology, confidence intervals, and the honest disagreements in the research.',
              },
            ].map(({ icon: Icon, color, title, label, body }) => (
              <div key={title} className="flex gap-4 px-6 py-6 md:first:pl-0 md:last:pr-0">
                <Icon size={18} className={cn('shrink-0 mt-0.5', color)} />
                <div>
                  <div className="flex items-baseline gap-2 mb-1.5">
                    <h3 className="font-semibold text-gray-900">{title}</h3>
                    <span className="text-xs text-gray-400">{label}</span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured articles ── */}
      {featuredPolicies.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex items-baseline justify-between mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Featured</p>
              <h2 className="text-2xl font-bold text-gray-900">Start here.</h2>
            </div>
            <Link href="/policies" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredPolicies.map((policy) => (
              <PolicyCard
                key={policy.slug}
                title={policy.title}
                tldr={policy.tldr}
                category={policy.category}
                slug={policy.slug}
                lastUpdated={policy.lastUpdated}
                owner={policy.owner}
                status={policy.status}
                featuredStat={policy.featuredStat}
                featuredStatLabel={policy.featuredStatLabel}
              />
            ))}
          </div>
        </section>
      )}

      {/* ── Contribute CTA ── */}
      <section style={{ backgroundColor: '#0a0f1a' }} className="text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Open Source</p>
            <h2 className="text-2xl font-bold mb-3">Think we got something wrong?</h2>
            <p className="text-gray-400 max-w-lg leading-relaxed">
              Good. All content lives in a public GitHub repo. Fork it, fix it, cite your source,
              open a PR. Section owners review and merge. Experts control what gets published.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 shrink-0 items-start md:items-end">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
            >
              <GitBranch size={16} />
              Open a Pull Request
            </a>
            <span className="text-xs text-gray-600 flex items-center gap-1.5">
              <Users size={11} />
              Content licensed CC BY 4.0
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
