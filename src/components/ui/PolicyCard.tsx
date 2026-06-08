import Link from 'next/link'
import { ArrowUpRight, Calendar } from 'lucide-react'
import { CATEGORY_META } from '@/lib/utils'

interface PolicyCardProps {
  title: string
  tldr: string
  category: string
  slug: string
  lastUpdated: string
  owner: string
  status: string
  featuredStat?: string
  featuredStatLabel?: string
}

export default function PolicyCard({
  title,
  tldr,
  category,
  slug,
  lastUpdated,
  status,
  featuredStat,
  featuredStatLabel,
}: PolicyCardProps) {
  const meta = CATEGORY_META[category]
  const href = `/policies/${category}/${slug}`

  return (
    <Link
      href={href}
      className="group block bg-white ring-1 ring-black/5 rounded-xl overflow-hidden hover:shadow-md hover:ring-black/10 transition-all duration-200"
    >
      <div className="p-5">
        {/* Category label — plain text, no pill */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            {meta?.label ?? category}
          </span>
          {status === 'draft' && (
            <span className="text-xs text-amber-600 font-medium">Draft</span>
          )}
        </div>

        <h3 className="font-semibold text-gray-900 text-base mb-2.5 leading-snug group-hover:text-blue-600 transition-colors">
          {title}
        </h3>

        {featuredStat && (
          <div className="mb-3">
            <span className="text-2xl font-bold text-gray-900 tabular-nums">{featuredStat}</span>
            {featuredStatLabel && (
              <p className="text-xs text-gray-400 mt-0.5 leading-snug">{featuredStatLabel}</p>
            )}
          </div>
        )}

        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-4">{tldr}</p>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <span className="flex items-center gap-1.5 text-xs text-gray-400">
            <Calendar size={11} />
            {new Date(lastUpdated).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          </span>
          <ArrowUpRight
            size={14}
            className="text-gray-300 group-hover:text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
          />
        </div>
      </div>
    </Link>
  )
}
