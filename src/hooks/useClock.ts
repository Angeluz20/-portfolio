import { useEffect, useMemo, useState } from 'react'
import { useLang } from '../i18n'

export interface ClockValue {
  time: string
  date: string
}

export function useClock(timeZone: string): ClockValue {
  const lang = useLang()
  const locale = lang === 'pt' ? 'pt-BR' : 'en-US'
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const formatters = useMemo(
    () => ({
      time: new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone,
      }),
      date: new Intl.DateTimeFormat(locale, {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        timeZone,
      }),
    }),
    [timeZone, locale],
  )

  return { time: formatters.time.format(now), date: formatters.date.format(now) }
}
