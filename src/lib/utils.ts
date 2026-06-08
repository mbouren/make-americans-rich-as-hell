import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// The Four Pillars: top-level navigation and content framework
export const PILLARS: Record<
  string,
  {
    label: string
    shortLabel: string
    tagline: string
    description: string
    categories: string[]
    color: string
    stat: string
    statLabel: string
  }
> = {
  affordable: {
    label: 'Make America Affordable Again',
    shortLabel: 'Your Wallet',
    tagline: 'Housing. Healthcare. Energy.',
    description:
      "The average American family spends more on housing and healthcare than on food and transportation combined. The fix is supply: build more, compete more, break up the monopolies that have been price-gouging for decades.",
    categories: ['housing', 'healthcare', 'trade', 'energy'],
    color: 'blue',
    stat: '$1,277',
    statLabel: 'avg. annual cost per household from 2018 tariffs alone',
  },
  competent: {
    label: 'Make Government Competent Again',
    shortLabel: 'Your Frustration',
    tagline: 'Infrastructure. Public Safety. Border Logistics.',
    description:
      "Government spending is at record highs. Outcomes are at record lows. The fix is accountability: outcome-based funding, competitive bids, and performance audits that actually mean something.",
    categories: ['immigration', 'infrastructure', 'governance'],
    color: 'emerald',
    stat: '47¢',
    statLabel: 'of every infrastructure dollar lost to administrative overhead',
  },
  opportunity: {
    label: 'Make Work Rewarding Again',
    shortLabel: 'Your Opportunity',
    tagline: 'Portable Benefits. AI Adaptation. Vocational Freedom.',
    description:
      "160 million workers have their healthcare chained to their employer. Portable benefits should travel with you between jobs. We're also clearing real pathways for the work that actually exists in 2029.",
    categories: ['labor', 'education', 'tech'],
    color: 'violet',
    stat: '160M',
    statLabel: 'workers whose health insurance is locked to their employer',
  },
  stability: {
    label: 'Make Politics Boring Again',
    shortLabel: 'Your Stability',
    tagline: 'Rule of Law. Legislative Productivity. Local Control.',
    description:
      "National politics shouldn't feel like an existential crisis every four years. Predictable governance, fiscal sanity, and local control lower the stakes. Your financial security shouldn't hinge on who wins in November.",
    categories: ['fiscal', 'elections', 'federalism'],
    color: 'amber',
    stat: '6%',
    statLabel: 'of bills introduced in Congress that become law (2023)',
  },
}

export const CATEGORY_META: Record<
  string,
  { label: string; color: string; description: string; pillar: string }
> = {
  trade: {
    label: 'Trade & Open Competition',
    color: 'blue',
    description: 'Tariffs, trade agreements, and what honest pricing looks like at the border.',
    pillar: 'affordable',
  },
  fiscal: {
    label: 'Fiscal Sanity',
    color: 'green',
    description: 'Strategic spending, tax policy, and what the data says about deficits.',
    pillar: 'stability',
  },
  healthcare: {
    label: 'Healthcare Costs',
    color: 'red',
    description: 'Why a knee replacement costs $40k here and $6k in Germany, and what it would take to fix it.',
    pillar: 'affordable',
  },
  housing: {
    label: 'Housing Supply',
    color: 'orange',
    description: 'The zoning laws, NIMBY veto power, and permit backlogs that created the affordability crisis.',
    pillar: 'affordable',
  },
  energy: {
    label: 'Energy & Climate',
    color: 'teal',
    description: 'Clean energy, grid reliability, and how to lower your utility bill while cutting emissions.',
    pillar: 'affordable',
  },
  labor: {
    label: 'Work & Portable Benefits',
    color: 'purple',
    description: 'Wages, benefits portability, AI adaptation, and the future of employment.',
    pillar: 'opportunity',
  },
  immigration: {
    label: 'Border & Immigration',
    color: 'yellow',
    description: 'Orderly process, enforcement that works, and the economic case for legal pathways.',
    pillar: 'competent',
  },
  infrastructure: {
    label: 'Infrastructure',
    color: 'slate',
    description: 'Why it costs 10x more to build a mile of subway here than in Europe, and what to do about it.',
    pillar: 'competent',
  },
}

export const COLOR_MAP: Record<
  string,
  { bg: string; text: string; border: string; badge: string; accent: string }
> = {
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-800',
    accent: 'bg-blue-600',
  },
  green: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-800',
    accent: 'bg-emerald-600',
  },
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-800',
    accent: 'bg-emerald-600',
  },
  red: {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
    badge: 'bg-rose-100 text-rose-800',
    accent: 'bg-rose-600',
  },
  orange: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200',
    badge: 'bg-orange-100 text-orange-800',
    accent: 'bg-orange-500',
  },
  teal: {
    bg: 'bg-teal-50',
    text: 'text-teal-700',
    border: 'border-teal-200',
    badge: 'bg-teal-100 text-teal-800',
    accent: 'bg-teal-600',
  },
  purple: {
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    border: 'border-violet-200',
    badge: 'bg-violet-100 text-violet-800',
    accent: 'bg-violet-600',
  },
  violet: {
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    border: 'border-violet-200',
    badge: 'bg-violet-100 text-violet-800',
    accent: 'bg-violet-600',
  },
  yellow: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-800',
    accent: 'bg-amber-500',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-800',
    accent: 'bg-amber-500',
  },
  slate: {
    bg: 'bg-slate-50',
    text: 'text-slate-700',
    border: 'border-slate-200',
    badge: 'bg-slate-100 text-slate-700',
    accent: 'bg-slate-600',
  },
}

// All pillars share the same brand blue. Differentiation is by label, not color.
export const PILLAR_COLORS: Record<string, { gradient: string; ring: string; text: string; light: string }> = {
  affordable:  { gradient: 'from-blue-600 to-violet-600', ring: 'ring-black/5', text: 'text-blue-600', light: 'bg-blue-50' },
  competent:   { gradient: 'from-blue-600 to-violet-600', ring: 'ring-black/5', text: 'text-blue-600', light: 'bg-blue-50' },
  opportunity: { gradient: 'from-blue-600 to-violet-600', ring: 'ring-black/5', text: 'text-blue-600', light: 'bg-blue-50' },
  stability:   { gradient: 'from-blue-600 to-violet-600', ring: 'ring-black/5', text: 'text-blue-600', light: 'bg-blue-50' },
}

// Chart series colors (multi-series charts still need distinct colors)
export const CHART_COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#f43f5e']
