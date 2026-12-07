import { useCallback, useState } from 'react'

export type ViewMode = 'island' | 'simple'

const STORAGE_KEY = 'portfolio-view'

function readInitialView(): ViewMode {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'simple' ? 'simple' : 'island'
  } catch {
    return 'island'
  }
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
