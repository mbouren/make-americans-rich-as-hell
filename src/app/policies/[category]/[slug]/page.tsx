import { allPolicies } from 'contentlayer/generated'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, User, GitBranch } from 'lucide-react'
import { CATEGORY_META } from '@/lib/utils'
import { SourcesList } from '@/components/SourceCitation'
import PolicyContent from '@/components/PolicyContent'

export function generateStaticParams() {
  return allPolicies.map((p) => ({
    category: p.categorySlug,
    slug: p.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params
  const policy = allPolicies.find((p) => p.categorySlug === category && p.slug === slug)
  if (!policy) return {}
  return {
    title: `${policy.title} | Project 2029`,
    description: policy.tldr,
  }
}

export default async function PolicyPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params
  const policy = allPolicies.find((p) => p.categorySlug === category && p.slug === slug)
  if (!policy) notFound()

  const meta = CATEGORY_META[policy.category]

  const githubEditUrl = `https://github.com/YOUR_HANDLE/project2029/edit/main/content/policies/${policy.categorySlug}/${policy.slug}.mdx`

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400 mb-8">
        <Link href="/policies" className="hover:text-slate-600 transition-colors">Policies</Link>
        <span>·</span>
        <Link href={`/policies/${policy.categorySlug}`} className="hover:text-slate-600 transition-colors">
          {meta?.label ?? policy.category}
        </Link>
      </div>

      {/* Header */}
      <header className="mb-10">
        <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-4 bg-blue-50 text-blue-700">
          {meta?.label ?? policy.category}
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-4">
          {policy.title}
        </h1>

        {/* TLDR banner */}
        <div className="rounded-xl p-5 bg-gray-50 ring-1 ring-black/5 mb-6">
          <div className="text-xs font-bold uppercase tracking-widest mb-2 text-gray-400">
            TL;DR (30 seconds)
          </div>
          <p className="text-slate-700 leading-relaxed font-medium">{policy.tldr}</p>
        </div>

        {/* Featured stat */}
        {policy.featuredStat && (
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-6 py-4">
              <div className="text-3xl font-bold text-slate-900">{policy.featuredStat}</div>
              {policy.featuredStatLabel && (
                <div className="text-sm text-slate-500 mt-0.5">{policy.featuredStatLabel}</div>
              )}
            </div>
          </div>
        )}

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 border-t border-slate-100 pt-4">
          <span className="flex items-center gap-1.5">
            <Calendar size={13} />
            Updated{' '}
            {new Date(policy.lastUpdated).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
          <span className="flex items-center gap-1.5">
            <User size={13} />
            {policy.owner}
          </span>
          {policy.tags && policy.tags.length > 0 && (
            <div className="flex gap-1.5 flex-wrap">
              {policy.tags.map((tag) => (
                <span key={tag} className="bg-slate-100 text-slate-500 text-xs px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* MDX Content (includes ReadingLevelTabs) */}
      <article>
        <PolicyContent code={policy.body.code} />
      </article>

      {/* Sources */}
      {policy.sources && <SourcesList sources={policy.sources} />}

      {/* Contribute footer */}
      <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-700">See something wrong?</p>
          <p className="text-xs text-slate-400 mt-0.5">
            All articles are open source. Suggest an edit or add a source via GitHub.
          </p>
        </div>
        <div className="flex gap-2">
          <a
            href={githubEditUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <GitBranch size={14} />
            Edit on GitHub
          </a>
          <Link
            href={`/policies/${policy.categorySlug}`}
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft size={14} />
            Back
          </Link>
        </div>
      </div>
    </div>
  )
}
