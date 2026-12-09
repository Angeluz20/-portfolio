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
    <div className="consent" role="dialog" aria-labelledby="consent-title" aria-describedby="consent-text">
      <span className="consent__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-4-4 1 1 0 0 0-1-1z" />
          <circle cx="8.5" cy="11" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="12.5" cy="15.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="16" cy="13" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <div className="consent__body">
        <strong id="consent-title">{t.consent.title}</strong>
        <p id="consent-text">{t.consent.text}</p>
      </div>
      <div className="consent__actions">
        <button type="button" className="consent__btn" onClick={() => choose('denied')}>
          {t.consent.decline}
        </button>
        <button type="button" className="consent__btn consent__btn--primary" onClick={() => choose('granted')}>
          {t.consent.accept}
        </button>
      </div>
    </div>
  )
}
