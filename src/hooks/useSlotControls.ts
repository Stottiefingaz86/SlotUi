import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AUTO_DELAYS,
  BET_OPTIONS,
  BUY_BONUS_MULTIPLIER,
  SPIN_DURATIONS,
  type SpeedLevel,
} from './slotConstants'

export function useSlotControls(initialBalance = 213.77, initialBet = 2) {
  const [balance, setBalance] = useState(initialBalance)
  const [bet, setBet] = useState(initialBet)
  const [isSpinning, setIsSpinning] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [musicEnabled, setMusicEnabled] = useState(true)
  const [speedLevel, setSpeedLevel] = useState<SpeedLevel>(0)

  const [betPickerOpen, setBetPickerOpen] = useState(false)
  const [autoPlayOpen, setAutoPlayOpen] = useState(false)
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)
  const [autoSpinsRemaining, setAutoSpinsRemaining] = useState(0)

  const spinTimeoutRef = useRef<number | undefined>(undefined)
  const wasSpinningRef = useRef(false)

  const clearSpinTimeout = useCallback(() => {
    if (spinTimeoutRef.current !== undefined) {
      window.clearTimeout(spinTimeoutRef.current)
      spinTimeoutRef.current = undefined
    }
  }, [])

  const performSpin = useCallback(() => {
    setIsSpinning(true)
    setBalance((prev) => prev - bet)

    clearSpinTimeout()
    spinTimeoutRef.current = window.setTimeout(() => {
      setIsSpinning(false)
      spinTimeoutRef.current = undefined
    }, SPIN_DURATIONS[speedLevel])
  }, [bet, speedLevel, clearSpinTimeout])

  const spin = useCallback(() => {
    if (isSpinning || balance < bet) return
    performSpin()
  }, [balance, bet, isSpinning, performSpin])

  const openBetPicker = useCallback(() => {
    if (isAutoPlaying) return
    setBetPickerOpen(true)
  }, [isAutoPlaying])

  const closeBetPicker = useCallback(() => {
    setBetPickerOpen(false)
  }, [])

  const selectBet = useCallback((amount: number) => {
    setBet(amount)
    setBetPickerOpen(false)
  }, [])

  const cycleSpeed = useCallback(() => {
    setSpeedLevel((prev) => ((prev + 1) % 3) as SpeedLevel)
  }, [])

  const openAutoPlay = useCallback(() => {
    if (isAutoPlaying) return
    setAutoPlayOpen(true)
  }, [isAutoPlaying])

  const closeAutoPlay = useCallback(() => {
    setAutoPlayOpen(false)
  }, [])

  const startAutoPlay = useCallback((spins: number, spinCost: number) => {
    setBet(spinCost)
    setAutoSpinsRemaining(spins)
    setIsAutoPlaying(true)
    setAutoPlayOpen(false)
  }, [])

  const stopAutoPlay = useCallback(() => {
    setIsAutoPlaying(false)
    setAutoSpinsRemaining(0)
    clearSpinTimeout()
  }, [clearSpinTimeout])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev)
  }, [])

  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => !prev)
  }, [])

  const buyBonusCost = bet * BUY_BONUS_MULTIPLIER

  const buyBonus = useCallback(() => {
    if (isSpinning || isAutoPlaying || balance < buyBonusCost) return
    setBalance((prev) => prev - buyBonusCost)
    setIsSpinning(true)

    clearSpinTimeout()
    spinTimeoutRef.current = window.setTimeout(() => {
      setIsSpinning(false)
      spinTimeoutRef.current = undefined
    }, SPIN_DURATIONS[speedLevel])
  }, [
    balance,
    buyBonusCost,
    isSpinning,
    isAutoPlaying,
    speedLevel,
    clearSpinTimeout,
  ])

  useEffect(() => {
    if (wasSpinningRef.current && !isSpinning && isAutoPlaying) {
      setAutoSpinsRemaining((prev) => {
        const next = prev - 1
        if (next <= 0) setIsAutoPlaying(false)
        return Math.max(0, next)
      })
    }
    wasSpinningRef.current = isSpinning
  }, [isSpinning, isAutoPlaying])

  useEffect(() => {
    if (!isAutoPlaying || isSpinning) return
    if (autoSpinsRemaining <= 0) {
      setIsAutoPlaying(false)
      return
    }
    if (balance < bet) {
      setIsAutoPlaying(false)
      setAutoSpinsRemaining(0)
      return
    }

    const id = window.setTimeout(() => {
      performSpin()
    }, AUTO_DELAYS[speedLevel])

    return () => window.clearTimeout(id)
  }, [isAutoPlaying, isSpinning, autoSpinsRemaining, balance, bet, speedLevel, performSpin])

  useEffect(() => {
    return () => clearSpinTimeout()
  }, [clearSpinTimeout])

  return {
    balance,
    bet,
    isSpinning,
    isAutoPlaying,
    autoSpinsRemaining,
    autoPlayOpen,
    betPickerOpen,
    soundEnabled,
    musicEnabled,
    speedLevel,
    betOptions: BET_OPTIONS,
    buyBonusCost,
    spin,
    openBetPicker,
    closeBetPicker,
    selectBet,
    cycleSpeed,
    openAutoPlay,
    closeAutoPlay,
    startAutoPlay,
    stopAutoPlay,
    buyBonus,
    toggleSound,
    toggleMusic,
    canSpin: balance >= bet && !isSpinning,
    canBuyBonus: balance >= buyBonusCost && !isSpinning && !isAutoPlaying,
  }
}
