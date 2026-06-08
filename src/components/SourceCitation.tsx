'use client'

import { useState } from 'react'
import { ExternalLink, Shield, AlertCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Source {
  title: string
  url: string
  credibility: 'high' | 'medium' | 'low'
  year?: number
  publisher?: string
}

const CREDIBILITY_CONFIG = {
  high: {
    icon: Shield,
    label: 'High credibility',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  medium: {
    icon: Info,
    label: 'Medium credibility',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  low: {
    icon: AlertCircle,
    label: 'Use with caution',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
  },
}

export function SourcesList({ sources }: { sources: Source[] }) {
  if (!sources || sources.length === 0) return null

  return (
    <div className="mt-10 pt-8 border-t border-slate-200">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">Sources & Citations</h2>
      <div className="space-y-3">
        {sources.map((source, i) => {
          const config = CREDIBILITY_CONFIG[source.credibility]
          const Icon = config.icon
          return (
            <div
              key={i}
              className={cn(
                'flex items-start gap-3 p-3 rounded-lg border text-sm',
                config.bg,
                config.border
              )}
            >
              <Icon size={15} className={cn('mt-0.5 shrink-0', config.color)} />
              <div className="flex-1 min-w-0">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-slate-800 hover:text-blue-600 transition-colors flex items-center gap-1"
                >
                  {source.title}
                  <ExternalLink size={11} className="shrink-0" />
                </a>
                <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500">
                  {source.publisher && <span>{source.publisher}</span>}
                  {source.publisher && source.year && <span>·</span>}
                  {source.year && <span>{source.year}</span>}
                  <span>·</span>
                  <span className={config.color}>{config.label}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function InlineCite({ children, href }: { children: React.ReactNode; href: string }) {
  const [show, setShow] = useState(false)

  return (
    <span className="relative inline">
      <button
        onClick={() => setShow(!show)}
        className="text-blue-500 hover:text-blue-700 text-xs font-mono align-super ml-0.5"
      >
        [{children}]
      </button>
      {show && (
        <span className="absolute bottom-full left-0 z-10 mb-1 w-64 bg-white border border-slate-200 shadow-lg rounded-lg p-3 text-xs text-slate-600">
          <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
            View source <ExternalLink size={10} />
          </a>
          <button
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600"
            onClick={() => setShow(false)}
          >
            ×
          </button>
        </span>
      )}
    </span>
  )
}
