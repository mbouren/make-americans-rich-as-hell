import { allPolicies } from 'contentlayer/generated'
import PolicyCard from '@/components/ui/PolicyCard'
import { CATEGORY_META } from '@/lib/utils'

export const metadata = {
  title: 'All Policies | Project 2029',
  description: 'Browse all evidence-based policy analyses.',
}

export default function PoliciesPage() {
  const byCategory = Object.keys(CATEGORY_META).reduce(
    (acc, cat) => {
      const policies = allPolicies.filter((p) => p.category === cat && p.status !== 'draft')
      if (policies.length > 0) acc[cat] = policies
      return acc
    },
    {} as Record<string, typeof allPolicies>
  )

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">All Policy Articles</h1>
        <p className="text-slate-500">
          {allPolicies.length} articles across {Object.keys(CATEGORY_META).length} categories.
          Each article is peer-reviewed and version-controlled.
        </p>
      </div>

      {Object.entries(byCategory).map(([cat, policies]) => (
        <section key={cat} className="mb-14">
          <div className="flex items-baseline gap-3 mb-5">
            <h2 className="text-xl font-bold text-slate-900">{CATEGORY_META[cat].label}</h2>
            <span className="text-sm text-slate-400">{policies.length} article{policies.length !== 1 ? 's' : ''}</span>
          </div>
          <p className="text-sm text-slate-500 mb-5">{CATEGORY_META[cat].description}</p>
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
        </section>
      ))}

      {Object.keys(byCategory).length === 0 && (
        <div className="text-center py-20 text-slate-400">
          <p className="text-lg">No published articles yet.</p>
          <p className="text-sm mt-2">Check back soon or contribute on GitHub.</p>
        </div>
      )}
    </div>
  )
}
