import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NavIconButton } from './NavIconButton'

interface BetPickerModalProps {
  open: boolean
  balance: number
  selectedBet: number
  options: readonly number[]
  onClose: () => void
  onSelect: (amount: number) => void
}

export function BetPickerModal({
  open,
  balance,
  selectedBet,
  options,
  onClose,
  onSelect,
}: BetPickerModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="fixed left-1/2 top-1/2 z-50 w-[min(340px,92vw)] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="overflow-hidden rounded-2xl border border-slot-accent/30 bg-[#1a1a1a] shadow-2xl">
              <div className="border-b border-white/[0.06] px-4 py-3.5">
                <h2 className="text-center text-sm font-bold uppercase tracking-[0.12em] text-white">
                  Bet ($)
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-2 p-3">
                {options.map((amount) => {
                  const selected = amount === selectedBet
                  const disabled = amount > balance

                  return (
                    <motion.button
                      key={amount}
                      type="button"
                      disabled={disabled}
                      whileTap={disabled ? undefined : { scale: 0.96 }}
                      onClick={() => onSelect(amount)}
                      className={cn(
                        'rounded-lg py-2.5 text-sm font-bold tabular-nums transition-colors',
                        selected
                          ? 'bg-slot-accent text-black'
                          : 'bg-[#2a2a2a] text-white hover:bg-[#353535]',
                        disabled && 'cursor-not-allowed opacity-30',
                      )}
                    >
                      {amount.toFixed(2)}
                    </motion.button>
                  )
                })}
              </div>

              <div className="border-t border-white/[0.06] p-3">
                <div className="rounded-lg bg-[#2a2a2a] py-3 text-center text-lg font-bold tabular-nums text-emerald-400">
                  {balance.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              <NavIconButton
                label="Close"
                onClick={onClose}
                className="size-11 border border-slot-accent/40 text-slot-accent hover:text-slot-accent"
                icon={X}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
