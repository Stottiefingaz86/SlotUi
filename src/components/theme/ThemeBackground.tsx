import { motion } from 'framer-motion'
import { useMemo } from 'react'
import type { ReactElement } from 'react'
import type { ThemeId } from '@/constants/themes'

interface ThemeBackgroundProps {
  themeId: ThemeId
}

interface Star {
  id: number
  left: number
  top: number
  size: number
  delay: number
  duration: number
}

interface Ember {
  id: number
  left: number
  delay: number
  duration: number
  size: number
}

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function DarkTheme() {
  const stars = useMemo<Star[]>(() => {
    const rand = mulberry32(42)
    return Array.from({ length: 64 }, (_, id) => ({
      id,
      left: rand() * 100,
      top: rand() * 100,
      size: rand() * 2 + 0.8,
      delay: rand() * 4,
      duration: 2.5 + rand() * 3,
    }))
  }, [])

  return (
    <div className="theme-bg theme-bg-dark absolute inset-0">
      <div className="theme-dark-nebula" />
      <div className="theme-dark-orb theme-dark-orb-a" />
      <div className="theme-dark-orb theme-dark-orb-b" />
      {stars.map((star) => (
        <span
          key={star.id}
          className="theme-star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

function LightTheme() {
  return (
    <div className="theme-bg theme-bg-light absolute inset-0">
      <div className="theme-light-ray theme-light-ray-a" />
      <div className="theme-light-ray theme-light-ray-b" />
      <div className="theme-light-cloud theme-light-cloud-a" />
      <div className="theme-light-cloud theme-light-cloud-b" />
      <div className="theme-light-cloud theme-light-cloud-c" />
    </div>
  )
}

function WarmTheme() {
  const embers = useMemo<Ember[]>(() => {
    const rand = mulberry32(77)
    return Array.from({ length: 28 }, (_, id) => ({
      id,
      left: rand() * 100,
      delay: rand() * 6,
      duration: 5 + rand() * 7,
      size: rand() * 3 + 2,
    }))
  }, [])

  return (
    <div className="theme-bg theme-bg-warm absolute inset-0">
      <div className="theme-warm-glow" />
      <div className="theme-warm-wave theme-warm-wave-a" />
      <div className="theme-warm-wave theme-warm-wave-b" />
      {embers.map((ember) => (
        <span
          key={ember.id}
          className="theme-ember"
          style={{
            left: `${ember.left}%`,
            width: ember.size,
            height: ember.size,
            animationDelay: `${ember.delay}s`,
            animationDuration: `${ember.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

function CoolTheme() {
  return (
    <div className="theme-bg theme-bg-cool absolute inset-0">
      <div className="theme-cool-aurora theme-cool-aurora-a" />
      <div className="theme-cool-aurora theme-cool-aurora-b" />
      <div className="theme-cool-aurora theme-cool-aurora-c" />
      <div className="theme-cool-shimmer" />
    </div>
  )
}

const themeViews: Record<ThemeId, () => ReactElement> = {
  dark: DarkTheme,
  light: LightTheme,
  warm: WarmTheme,
  cool: CoolTheme,
}

export function ThemeBackground({ themeId }: ThemeBackgroundProps) {
  const View = themeViews[themeId]

  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        key={themeId}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <View />
      </motion.div>
    </div>
  )
}
