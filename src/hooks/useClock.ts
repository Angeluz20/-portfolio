import { useEffect, useMemo, useState } from 'react'

export interface ClockValue {
  time: string
  date: string
}

export function useClock(timeZone: string): ClockValue {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const formatters = useMemo(
    () => ({
      time: new Intl.DateTimeFormat('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone,
      }),
      date: new Intl.DateTimeFormat('pt-BR', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        timeZone,
      }),
    }),
    [timeZone],
  )

  return { time: formatters.time.format(now), date: formatters.date.format(now) }
}
