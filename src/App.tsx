import { useState } from 'react'
import { SlotOverlay } from '@/components/slot-ui/SlotOverlay'
import { ThemeSwiper } from '@/components/slot-ui/ThemeSwiper'
import { ThemeBackground } from '@/components/theme/ThemeBackground'
import { THEMES } from '@/constants/themes'
import { useSlotControls } from '@/hooks/useSlotControls'

export default function App() {
  const [themeIndex, setThemeIndex] = useState(0)
  const theme = THEMES[themeIndex]
  const controls = useSlotControls()

  return (
    <div className="relative h-full w-full">
      <SlotOverlay
        themeChrome={theme.chrome}
        balance={controls.balance}
        bet={controls.bet}
        isSpinning={controls.isSpinning}
        isAutoPlaying={controls.isAutoPlaying}
        autoSpinsRemaining={controls.autoSpinsRemaining}
        autoPlayOpen={controls.autoPlayOpen}
        betPickerOpen={controls.betPickerOpen}
        betOptions={controls.betOptions}
        speedLevel={controls.speedLevel}
        soundEnabled={controls.soundEnabled}
        musicEnabled={controls.musicEnabled}
        canSpin={controls.canSpin}
        canBuyBonus={controls.canBuyBonus}
        buyBonusCost={controls.buyBonusCost}
        onOpenBetPicker={controls.openBetPicker}
        onBuyBonus={controls.buyBonus}
        onCloseBetPicker={controls.closeBetPicker}
        onSelectBet={controls.selectBet}
        onCycleSpeed={controls.cycleSpeed}
        onToggleSound={controls.toggleSound}
        onToggleMusic={controls.toggleMusic}
        onSpin={controls.spin}
        onOpenAutoPlay={controls.openAutoPlay}
        onCloseAutoPlay={controls.closeAutoPlay}
        onStartAutoPlay={controls.startAutoPlay}
        onStopAutoPlay={controls.stopAutoPlay}
      >
        <ThemeBackground themeId={theme.id} />
        <ThemeSwiper index={themeIndex} onChange={setThemeIndex} />
      </SlotOverlay>
    </div>
  )
}
