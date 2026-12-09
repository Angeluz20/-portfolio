import { useState } from 'react'
import { ANALYTICS_ENABLED, getConsent, setConsent } from '../../analytics'
import { useT } from '../../i18n'

export function ConsentBanner() {
  const t = useT()
  const [visible, setVisible] = useState(() => ANALYTICS_ENABLED && getConsent() === null)
  if (!visible) return null

  const choose = (value: 'granted' | 'denied') => {
    setConsent(value)
    setVisible(false)
  }

  return (
    <div className="consent" role="dialog" aria-label={t.consent.title}>
      <p>{t.consent.text}</p>
      <div className="consent__actions">
        <button type="button" className="btn btn--small" onClick={() => choose('denied')}>
          {t.consent.decline}
        </button>
        <button type="button" className="btn btn--small btn--primary" onClick={() => choose('granted')}>
          {t.consent.accept}
        </button>
      </div>
    </div>
  )
}
