import { useCallback, useState } from 'react'

export type ViewMode = 'island' | 'simple'

const STORAGE_KEY = 'portfolio-view'

function readInitialView(): ViewMode {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'simple' || stored === 'island') return stored
  } catch {
    return 'island'
  }
  return window.matchMedia('(max-width: 700px), (pointer: coarse)').matches ? 'simple' : 'island'
}

export function useViewMode() {
  const [view, setView] = useState<ViewMode>(readInitialView)

  const toggleView = useCallback(() => {
    setView((current) => {
      const next = current === 'island' ? 'simple' : 'island'
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
      }
      return next
    })
  }, [])

  return { view, toggleView }
}
