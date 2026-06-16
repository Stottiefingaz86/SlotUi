import type { ThemeChrome } from '@/contexts/ThemeChromeContext'

export const THEMES = [
  { id: 'dark', label: 'Dark', chrome: 'dark' as ThemeChrome },
  { id: 'light', label: 'Light', chrome: 'light' as ThemeChrome },
  { id: 'warm', label: 'Warm', chrome: 'dark' as ThemeChrome },
  { id: 'cool', label: 'Cool', chrome: 'dark' as ThemeChrome },
] as const

export type ThemeId = (typeof THEMES)[number]['id']
