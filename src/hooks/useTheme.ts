import { useCallback, useEffect, useState } from 'react'
import type { ThemeMode } from '../data/portfolio'

const STORAGE_KEY = 'portfolio-theme'

function readInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'day' || saved === 'night') return saved
  } catch {
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day'
}

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(readInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = mode
    try {
      window.localStorage.setItem(STORAGE_KEY, mode)
    } catch {
    }
  }, [mode])

  const toggle = useCallback(() => setMode((m) => (m === 'day' ? 'night' : 'day')), [])

  return { mode, toggle }
}
