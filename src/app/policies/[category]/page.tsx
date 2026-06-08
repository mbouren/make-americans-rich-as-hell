import { allPolicies } from 'contentlayer/generated'
import { notFound } from 'next/navigation'
import PolicyCard from '@/components/ui/PolicyCard'
import { CATEGORY_META } from '@/lib/utils'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export function generateStaticParams() {
  return Object.keys(CATEGORY_META).map((cat) => ({ category: cat }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const meta = CATEGORY_META[category]
  if (!meta) return {}
  return {
    title: `${meta.label} Policy | Project 2029`,
    description: meta.description,
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const meta = CATEGORY_META[category]
  if (!meta) notFound()

  const policies = allPolicies.filter((p) => p.category === category && p.status !== 'draft')
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <Link href="/policies" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-600 mb-8 transition-colors">
        <ArrowLeft size={14} />
        All policies
      </Link>

      <div className="rounded-2xl p-8 mb-10 bg-gray-50 ring-1 ring-black/5">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600 mb-2 block">
          Policy Topic
        </span>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{meta.label}</h1>
        <p className="text-slate-600 max-w-2xl">{meta.description}</p>
        <div className="mt-4 text-sm text-slate-500">
          {policies.length} published article{policies.length !== 1 ? 's' : ''}
        </div>
      </div>

      {policies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
        <div className="text-center py-20 text-slate-400">
          <p>No published articles in this category yet.</p>
          <a
            href="https://github.com"
            className="mt-3 inline-block text-blue-600 hover:text-blue-700 text-sm"
          >
            Be the first to contribute →
          </a>
        </div>
      )}
    </div>
  )
}
