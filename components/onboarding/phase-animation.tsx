'use client'

import { motion } from 'framer-motion'

import { Box, Dna, Megaphone, Puzzle, Radar, Timer } from 'lucide-react'
import type { Anim } from '@/lib/i18n'

const icons: Record<Anim, typeof Radar> = {
  radar: Radar,
  dna: Dna,
  puzzle: Puzzle,
  megaphone: Megaphone,
  timer: Timer,
  box: Box,
}
const spin = {
  radar: {
    rotate: [0, 360],
    transition: { duration: 6, repeat: Infinity, ease: 'linear' },
  },
  dna: {
    rotateY: [0, 360],
    transition: { duration: 4, repeat: Infinity, ease: 'linear' },
  },
  puzzle: {
    rotate: [0, 8, -8, 0],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
  megaphone: {
    rotate: [0, -6, 6, 0],
    transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
  },
  timer: {
    scale: [1, 1.08, 1],
    transition: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' },
  },
  box: {
    y: [0, -4, 0],
    transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
  },
}

export function PhaseAnimation({ anim }: { anim: Anim }) {
  const Icon = icons[anim]
  return (
    <motion.div
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 16 }}
      className="relative flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand"
    >
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-2xl border border-brand/20"
        animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.span
        animate={spin[anim] as any}
        style={{ display: 'inline-flex' }}
      >
        <Icon className="size-7" strokeWidth={2} />
      </motion.span>
    </motion.div>
  )
}
