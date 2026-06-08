'use client'

import { ExternalLink } from 'lucide-react'

interface ComparisonRow {
  label: string
  value: number
  highlight?: boolean
}

interface ComparisonChartProps {
  title: string
  data: ComparisonRow[]
  prefix?: string
  suffix?: string
  note?: string
  source?: { title: string; url: string }
}

function formatValue(value: number, prefix = '', suffix = '') {
  if (value >= 1_000_000) return `${prefix}${(value / 1_000_000).toFixed(1)}M${suffix}`
  if (value >= 1_000) return `${prefix}${(value / 1_000).toFixed(0)}k${suffix}`
  return `${prefix}${value.toLocaleString()}${suffix}`
}

export function ComparisonChart({ title, data, prefix = '', suffix = '', note, source }: ComparisonChartProps) {
  const max = Math.max(...data.map((d) => d.value))

  return (
    <figure className="my-8 not-prose">
      <p className="text-sm font-semibold text-gray-700 mb-4">{title}</p>
      <div className="space-y-3">
        {data.map((row) => {
          const pct = (row.value / max) * 100
          return (
            <div key={row.label} className="grid items-center gap-3" style={{ gridTemplateColumns: '130px 1fr 80px' }}>
              <span className={`text-sm text-right ${row.highlight ? 'font-semibold text-gray-900' : 'text-gray-500'}`}>
                {row.label}
              </span>
              <div className="h-7 bg-gray-100 rounded-sm overflow-hidden">
                <div
                  className={`h-full rounded-sm transition-all ${row.highlight ? 'bg-blue-500' : 'bg-gray-300'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className={`text-sm font-semibold tabular-nums ${row.highlight ? 'text-blue-600' : 'text-gray-500'}`}>
                {formatValue(row.value, prefix, suffix)}
              </span>
            </div>
          )
        })}
      </div>
      {note && <p className="text-xs text-gray-400 mt-4 leading-relaxed">{note}</p>}
      {source && (
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-blue-500 mt-3 transition-colors"
        >
          Source: {source.title}
          <ExternalLink size={10} />
        </a>
      )}
    </figure>
  )
}
