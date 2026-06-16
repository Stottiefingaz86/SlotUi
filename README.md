# Slot UI Template

A premium, game-agnostic casino slot GUI overlay. Drop your slot game behind it — the UI sits on top with a glass navigation bar that works on both dark and light game backgrounds.

## Design

Inspired by WINGO-style simplicity, elevated with:

- **Audi RS6 palette** — racing red accent (`#E8002D`), white text, charcoal glass surfaces
- **Agnostic nav** — frosted dark glass with backdrop blur, readable on any game art
- **Hero spin button** — elevated red circle with pulse glow, shimmer, and spin animation
- **Smooth motion** — Framer Motion spring animations throughout
- **Top-left menu** — hamburger drawer with sound toggle, rules, and help

## Core Controls

| Control | Location |
|---------|----------|
| Spin | Center hero button |
| Bet +/- | Flanking spin button |
| Balance | Left + bottom strip |
| Auto Spin | Right of spin |
| Menu + Sound | Top-left drawer |

## Quick Start

```bash
npm install
npm run dev
```

## Usage

```tsx
import { SlotOverlay } from '@/components/slot-ui/SlotOverlay'
import { useSlotControls } from '@/hooks/useSlotControls'

function Game() {
  const controls = useSlotControls()

  return (
    <SlotOverlay
      balance={controls.balance}
      bet={controls.bet}
      isSpinning={controls.isSpinning}
      autoSpin={controls.autoSpin}
      soundEnabled={controls.soundEnabled}
      canSpin={controls.canSpin}
      onDecreaseBet={controls.decreaseBet}
      onIncreaseBet={controls.increaseBet}
      onSpin={controls.spin}
      onToggleAutoSpin={controls.toggleAutoSpin}
      onToggleSound={controls.toggleSound}
    >
      {/* Your slot game canvas / iframe / WebGL renderer */}
      <YourSlotGame />
    </SlotOverlay>
  )
}
```

## Demo

The included demo cycles through 4 background themes (dark fantasy, bright candy, olympus gold, light ice) using the top-right switcher to prove the UI stays legible on any game art.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide icons
