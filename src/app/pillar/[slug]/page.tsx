import { allPolicies } from 'contentlayer/generated'
import { notFound } from 'next/navigation'
import PolicyCard from '@/components/ui/PolicyCard'
import { PILLARS } from '@/lib/utils'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const PILLAR_KEYS = ['affordable', 'competent', 'opportunity', 'stability']

export function generateStaticParams() {
  return PILLAR_KEYS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const pillar = PILLARS[slug]
  if (!pillar) return {}
  return {
    title: `${pillar.label} | Project 2029`,
    description: pillar.description,
  }
}

export default async function PillarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const pillar = PILLARS[slug]
  if (!pillar) notFound()

  const policies = allPolicies.filter(
    (p) => pillar.categories.includes(p.category) && p.status !== 'draft'
  )
  const otherPillarKeys = PILLAR_KEYS.filter((k) => k !== slug)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-600 mb-8 transition-colors"
      >
        <ArrowLeft size={14} />
        Home
      </Link>

      {/* Pillar hero */}
      <div className="relative rounded-2xl overflow-hidden bg-slate-900 text-white p-8 md:p-12 mb-12">
        <div className="relative">
          <div className="text-xs font-bold uppercase tracking-widest mb-2 text-blue-400">
            {pillar.shortLabel}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">{pillar.label}</h1>
          <p className="text-slate-300 max-w-2xl leading-relaxed text-lg mb-6">{pillar.description}</p>

          {/* Featured stat */}
          <div className="inline-flex flex-col bg-white/10 border border-white/20 rounded-xl px-5 py-3">
            <span className="text-2xl font-bold text-white">{pillar.stat}</span>
            <span className="text-xs text-slate-400 mt-0.5">{pillar.statLabel}</span>
          </div>
        </div>
      </div>

      {/* Articles */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-slate-900 mb-1">
          {policies.length} Article{policies.length !== 1 ? 's' : ''}
        </h2>
        <p className="text-sm text-slate-500">
          Covering: {pillar.categories.join(' · ')}
        </p>
      </div>

      {policies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {policies.map((policy) => (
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
      ) : (
        <div className="text-center py-20 text-slate-400 mb-16">
          <p className="text-lg">No articles published yet for this pillar.</p>
          <a
            href="https://github.com"
            className="mt-3 inline-block text-blue-600 hover:text-blue-700 text-sm"
          >
            Be the first to contribute →
          </a>
        </div>
      )}

      {/* Other pillars */}
      <div className="border-t border-slate-200 pt-10">
        <h3 className="text-sm font-semibold text-slate-500 mb-5 uppercase tracking-wide">
          The other three pillars
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {otherPillarKeys.map((key) => {
            const other = PILLARS[key]
            return (
              <Link
                key={key}
                href={`/pillar/${key}`}
                className="group flex flex-col p-4 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all bg-white"
              >
                <div className="text-xs font-bold uppercase tracking-wide mb-1 text-blue-600">
                  {other.shortLabel}
                </div>
                <div className="text-sm font-semibold text-slate-800 group-hover:text-slate-600 transition-colors mb-1">
                  {other.label}
                </div>
                <div className="text-xs text-slate-400 mt-auto flex items-center gap-1 pt-2">
                  Explore <ArrowRight size={11} />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
