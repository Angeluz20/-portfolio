import { useCallback, useState } from 'react'
import type { MilestoneId } from '../data/portfolio'

export function useCameraFocus() {
  const [selectedId, setSelectedId] = useState<MilestoneId | null>(null)
  const [resetNonce, setResetNonce] = useState(0)

  const focus = useCallback((id: MilestoneId) => setSelectedId(id), [])
  const reset = useCallback(() => {
    setSelectedId(null)
    setResetNonce((n) => n + 1)
  }, [])

  return { selectedId, resetNonce, focus, reset }
}
