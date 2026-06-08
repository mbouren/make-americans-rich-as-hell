import { PolicyBarChart, PolicyAreaChart, PolicyLineChart } from '@/components/charts/PolicyChart'
import { ComparisonChart } from '@/components/charts/ComparisonChart'
import { MetricRow } from '@/components/charts/MetricRow'
import { InlineCite } from '@/components/SourceCitation'
import { AlertTriangle, CheckCircle, Info, TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Callout({
  type = 'info',
  children,
}: {
  type?: 'info' | 'warning' | 'success' | 'up' | 'down'
  children: React.ReactNode
}) {
  const config = {
    info: { Icon: Info, bg: 'bg-blue-50', border: 'border-blue-100', text: 'text-blue-700', icon: 'text-blue-400' },
    warning: { Icon: AlertTriangle, bg: 'bg-amber-50', border: 'border-amber-100', text: 'text-amber-800', icon: 'text-amber-400' },
    success: { Icon: CheckCircle, bg: 'bg-emerald-50', border: 'border-emerald-100', text: 'text-emerald-800', icon: 'text-emerald-400' },
    up: { Icon: TrendingUp, bg: 'bg-emerald-50', border: 'border-emerald-100', text: 'text-emerald-800', icon: 'text-emerald-400' },
    down: { Icon: TrendingDown, bg: 'bg-rose-50', border: 'border-rose-100', text: 'text-rose-800', icon: 'text-rose-400' },
  }
  const { Icon, bg, border, text, icon } = config[type]

  return (
    <div className={cn('flex gap-3 p-4 rounded-lg border my-5 not-prose ring-1 ring-black/5', bg, border)}>
      <Icon size={15} className={cn('mt-0.5 shrink-0', icon)} />
      <div className={cn('text-sm leading-relaxed font-sans', text)}>{children}</div>
    </div>
  )
}

export function StatBox({ value, label, context }: { value: string; label: string; context?: string }) {
  return (
    <div className="not-prose inline-flex flex-col items-start bg-gray-50 ring-1 ring-black/5 rounded-xl px-6 py-4 my-3">
      <div className="text-3xl font-bold text-gray-900 tabular-nums">{value}</div>
      <div className="text-sm font-medium text-gray-700 mt-1">{label}</div>
      {context && <div className="text-xs text-gray-400 mt-0.5 leading-relaxed">{context}</div>}
    </div>
  )
}

export function KeyFinding({ children }: { children: React.ReactNode }) {
  return (
    <div className="not-prose my-5 pl-4 border-l-2 border-blue-300">
      <p className="text-sm font-sans font-medium text-gray-700 leading-relaxed">{children}</p>
    </div>
  )
}

export const MDX_COMPONENTS = {
  PolicyBarChart,
  PolicyAreaChart,
  PolicyLineChart,
  ComparisonChart,
  MetricRow,
  InlineCite,
  Callout,
  StatBox,
  KeyFinding,
}
