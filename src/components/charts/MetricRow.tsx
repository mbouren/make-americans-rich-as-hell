import { TrendingDown, TrendingUp, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Metric {
  value: string
  label: string
  context?: string
  trend?: 'up' | 'down' | 'neutral'
  trendLabel?: string
}

interface MetricRowProps {
  metrics: Metric[]
  eyebrow?: string
}

const TREND_CONFIG = {
  up: { Icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
  down: { Icon: TrendingDown, color: 'text-pink-600', bg: 'bg-pink-50' },
  neutral: { Icon: Minus, color: 'text-gray-400', bg: 'bg-gray-50' },
}

export function MetricRow({ metrics, eyebrow }: MetricRowProps) {
  return (
    <div className="not-prose my-8">
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">{eyebrow}</p>
      )}
      <div className={cn(
        'grid gap-px bg-gray-200 rounded-xl overflow-hidden ring-1 ring-black/5',
        metrics.length === 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
      )}>
        {metrics.map((m, i) => {
          const trend = m.trend ? TREND_CONFIG[m.trend] : null
          return (
            <div key={i} className="bg-white px-6 py-5">
              <div className="text-3xl font-bold text-gray-900 tabular-nums leading-none mb-2">
                {m.value}
              </div>
              <div className="text-sm font-medium text-gray-700 leading-snug mb-1">
                {m.label}
              </div>
              {m.context && (
                <div className="text-xs text-gray-400 leading-relaxed mt-1">{m.context}</div>
              )}
              {trend && m.trendLabel && (
                <div className={cn('inline-flex items-center gap-1 text-xs font-medium mt-2 px-2 py-0.5 rounded-full', trend.color, trend.bg)}>
                  <trend.Icon size={11} />
                  {m.trendLabel}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
