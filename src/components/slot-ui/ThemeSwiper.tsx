import { motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { THEMES } from '@/constants/themes'
import { useThemeChrome } from '@/contexts/ThemeChromeContext'

interface ThemeSwiperProps {
  index: number
  onChange: (index: number) => void
}

const SWIPE_THRESHOLD = 48

export function ThemeSwiper({ index, onChange }: ThemeSwiperProps) {
  const theme = THEMES[index]
  const isLight = useThemeChrome() === 'light'
  const x = useMotionValue(0)
  const opacity = useTransform(x, [-80, 0, 80], [0.6, 1, 0.6])

  const goPrev = () => onChange((index - 1 + THEMES.length) % THEMES.length)
  const goNext = () => onChange((index + 1) % THEMES.length)

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD) goNext()
    else if (info.offset.x > SWIPE_THRESHOLD) goPrev()
  }

  return (
    <div className="pointer-events-auto absolute inset-0 z-[5] flex items-center justify-center">
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.35}
        style={{ x, opacity }}
        onDragEnd={handleDragEnd}
        className={cn(
          'flex cursor-grab touch-pan-y flex-col items-center gap-2 active:cursor-grabbing',
          'select-none',
        )}
      >
        <div
          className={cn(
            'flex items-center gap-2 rounded-full border px-2 py-1.5 backdrop-blur-md',
            isLight
              ? 'border-black/[0.1] bg-black/[0.06]'
              : 'border-white/[0.1] bg-black/35',
          )}
        >
          <button
            type="button"
            aria-label="Previous theme"
            onClick={goPrev}
            className={cn(
              'flex size-7 items-center justify-center rounded-full transition-colors',
              isLight
                ? 'text-black/50 hover:bg-black/[0.06] hover:text-black'
                : 'text-white/50 hover:bg-white/[0.06] hover:text-white',
            )}
          >
            <ChevronLeft strokeWidth={2} className="size-4" />
          </button>

          <motion.span
            key={theme.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'min-w-[72px] text-center text-xs font-semibold uppercase tracking-[0.14em]',
              isLight ? 'text-black' : 'text-white',
            )}
          >
            {theme.label}
          </motion.span>

          <button
            type="button"
            aria-label="Next theme"
            onClick={goNext}
            className={cn(
              'flex size-7 items-center justify-center rounded-full transition-colors',
              isLight
                ? 'text-black/50 hover:bg-black/[0.06] hover:text-black'
                : 'text-white/50 hover:bg-white/[0.06] hover:text-white',
            )}
          >
            <ChevronRight strokeWidth={2} className="size-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {THEMES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Theme: ${item.label}`}
              onClick={() => onChange(i)}
              className={cn(
                'h-1 rounded-full transition-all',
                i === index
                  ? 'w-4 bg-slot-accent'
                  : cn('w-1', isLight ? 'bg-black/20' : 'bg-white/25'),
              )}
            />
          ))}
        </div>

        <p className={cn('text-[10px]', isLight ? 'text-black/35' : 'text-white/30')}>
          Swipe to change theme
        </p>
      </motion.div>
    </div>
  )
}
