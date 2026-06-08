'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

type Level = 'voter' | 'policy' | 'academic'

const LEVELS: { id: Level; label: string; description: string }[] = [
  { id: 'voter', label: 'Plain English', description: '2-min read · No jargon' },
  { id: 'policy', label: 'Policy Wonk', description: '10-min read · Detailed' },
  { id: 'academic', label: 'Deep Dive', description: 'Full citations · Academic' },
]

interface ReadingLevelTabsProps {
  voter: React.ReactNode
  policy: React.ReactNode
  academic: React.ReactNode
}

export default function ReadingLevelTabs({ voter, policy, academic }: ReadingLevelTabsProps) {
  const [active, setActive] = useState<Level>('voter')

  const content = { voter, policy, academic }

  return (
    <div>
      <div className="flex gap-1 p-1 bg-slate-100 rounded-xl mb-8 w-fit">
        {LEVELS.map((level) => (
          <button
            key={level.id}
            onClick={() => setActive(level.id)}
            className={cn(
              'relative flex flex-col items-start px-4 py-2.5 rounded-lg text-left transition-colors text-sm',
              active === level.id
                ? 'text-slate-900'
                : 'text-slate-500 hover:text-slate-700'
            )}
          >
            {active === level.id && (
              <motion.div
                layoutId="tab-bg"
                className="absolute inset-0 bg-white shadow-sm rounded-lg"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
              />
            )}
            <span className="relative font-semibold leading-tight">{level.label}</span>
            <span className="relative text-xs text-slate-400 font-normal">{level.description}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="prose max-w-none"
        >
          {content[active]}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
