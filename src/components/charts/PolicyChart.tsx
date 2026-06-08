'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
  AreaChart,
  Area,
} from 'recharts'
import { ExternalLink } from 'lucide-react'

interface ChartSource {
  title: string
  url: string
}

// Tremor color palette
const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#f43f5e', '#06b6d4']

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function TremorTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white shadow-md ring-1 ring-black/10 rounded-lg px-3 py-2.5 text-xs">
      <p className="font-medium text-gray-700 mb-1.5">{label}</p>
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: p.color }} />
          <span className="text-gray-500">{p.name}</span>
          <span className="font-semibold text-gray-900 ml-auto pl-4">{p.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

interface PolicyBarChartProps {
  data: Array<Record<string, string | number>>
  xKey: string
  bars: Array<{ key: string; color?: string; label: string }>
  title: string
  yLabel?: string
  source?: ChartSource
}

export function PolicyBarChart({ data, xKey, bars, title, yLabel, source }: PolicyBarChartProps) {
  return (
    <figure className="my-8 not-prose">
      <div className="mb-3">
        <p className="text-sm font-semibold text-gray-700">{title}</p>
        {yLabel && <p className="text-xs text-gray-400 mt-0.5">{yLabel}</p>}
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
          <XAxis
            dataKey={xKey}
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<TremorTooltip />} cursor={{ fill: '#f9fafb' }} />
          {bars.length > 1 && (
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 11, paddingTop: 12, color: '#6b7280' }}
            />
          )}
          {bars.map((b, i) => (
            <Bar
              key={b.key}
              dataKey={b.key}
              name={b.label}
              fill={b.color ?? COLORS[i % COLORS.length]}
              radius={[3, 3, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
      {source && (
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-blue-500 mt-2 transition-colors"
        >
          Source: {source.title}
          <ExternalLink size={10} />
        </a>
      )}
    </figure>
  )
}

interface PolicyAreaChartProps {
  data: Array<Record<string, string | number>>
  xKey: string
  areas: Array<{ key: string; color?: string; label: string }>
  title: string
  yLabel?: string
  source?: ChartSource
  referenceLine?: { y?: number; label: string }
}

export function PolicyAreaChart({ data, xKey, areas, title, yLabel, source, referenceLine }: PolicyAreaChartProps) {
  return (
    <figure className="my-8 not-prose">
      <div className="mb-3">
        <p className="text-sm font-semibold text-gray-700">{title}</p>
        {yLabel && <p className="text-xs text-gray-400 mt-0.5">{yLabel}</p>}
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
          <defs>
            {areas.map((a, i) => {
              const color = a.color ?? COLORS[i % COLORS.length]
              return (
                <linearGradient key={a.key} id={`grad-${a.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.15} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              )
            })}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
          <XAxis
            dataKey={xKey}
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<TremorTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
          {areas.length > 1 && (
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, paddingTop: 12, color: '#6b7280' }} />
          )}
          {referenceLine?.y !== undefined && (
            <ReferenceLine
              y={referenceLine.y}
              stroke="#d1d5db"
              strokeDasharray="4 4"
              label={{ value: referenceLine.label, fontSize: 10, fill: '#9ca3af', position: 'right' }}
            />
          )}
          {areas.map((a, i) => {
            const color = a.color ?? COLORS[i % COLORS.length]
            return (
              <Area
                key={a.key}
                type="monotone"
                dataKey={a.key}
                name={a.label}
                stroke={color}
                strokeWidth={2}
                fill={`url(#grad-${a.key})`}
                dot={false}
                activeDot={{ r: 3, fill: color, strokeWidth: 0 }}
              />
            )
          })}
        </AreaChart>
      </ResponsiveContainer>
      {source && (
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-blue-500 mt-2 transition-colors"
        >
          Source: {source.title}
          <ExternalLink size={10} />
        </a>
      )}
    </figure>
  )
}

// Keep PolicyLineChart as an alias for PolicyAreaChart for backward compat
export function PolicyLineChart(props: PolicyAreaChartProps & { lines?: Array<{ key: string; color?: string; label: string }> }) {
  const areas = props.lines ?? props.areas ?? []
  return <PolicyAreaChart {...props} areas={areas} />
}
