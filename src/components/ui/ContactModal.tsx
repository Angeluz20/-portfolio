import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { track } from '../../analytics'
import { profile } from '../../data/portfolio'
import { useContent, useT } from '../../i18n'
import { useEscape } from '../../hooks/useEscape'
import { CheckIcon, CloseIcon, CopyIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, SendIcon, WhatsappIcon } from './Icons'

interface ContactModalProps {
  open: boolean
  onClose: () => void
}

type CopyKey = 'email' | 'phone'
type SendStatus = 'idle' | 'sending' | 'sent' | 'error'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const COOLDOWN_MS = 30_000
const MAX_SENDS = 3
const MIN_FILL_MS = 3_000

const whatsappBase = `https://wa.me/${profile.phone.replace(/\D/g, '')}`

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  }
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const t = useT()
  const { profile: localized } = useContent()
  const whatsappUrl = `${whatsappBase}?text=${encodeURIComponent(t.contact.greeting(profile.name.split(' ')[0] ?? ''))}`
  const [copied, setCopied] = useState<CopyKey | null>(null)
  const [failed, setFailed] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const timer = useRef<number>(0)
  const [composing, setComposing] = useState(false)
  const [status, setStatus] = useState<SendStatus>('idle')
  const openedAt = useRef(0)
  const sends = useRef<number[]>([])

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (String(data.get('_gotcha') ?? '')) return
    const name = String(data.get('name') ?? '').trim()
    const from = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !from || !message) return
    if (name.length > 80 || from.length > 120 || message.length > 1500 || message.length < 5 || !EMAIL_PATTERN.test(from)) {
      setStatus('error')
      return
    }
    const now = Date.now()
    const recent = sends.current.filter((time) => now - time < 3_600_000)
    const last = recent[recent.length - 1] ?? 0
    if (now - openedAt.current < MIN_FILL_MS || recent.length >= MAX_SENDS || now - last < COOLDOWN_MS) {
      setStatus('error')
      return
    }

    if (!profile.formEndpoint) {
      const subject = encodeURIComponent(t.contact.subject(name))
      const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`)
      sends.current = [...recent, now]
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email: from, message, _subject: t.contact.subject(name) }),
      })
      if (!response.ok) throw new Error(String(response.status))
      sends.current = [...recent, now]
      track('form_sent')
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  useEscape(open, onClose)

  useEffect(() => {
    if (open) {
      openedAt.current = Date.now()
      closeRef.current?.focus()
    }
  }, [open])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = useCallback(async (key: CopyKey, value: string) => {
    const ok = await copyText(value)
    window.clearTimeout(timer.current)
    setFailed(!ok)
    setCopied(ok ? key : null)
    timer.current = window.setTimeout(() => {
      setCopied(null)
      setFailed(false)
    }, 1900)
  }, [])

  const row = (key: CopyKey, icon: ReactNode, label: string, value: string, href: string) => {
    const done = copied === key
    return (
      <div className="contact__row">
        <span className="contact__icon">{icon}</span>
        <div className="contact__info">
          <span className="contact__label">{label}</span>
          <a href={href} className="contact__value">{value}</a>
        </div>
        <button
          type="button"
          className={`btn btn--small${done ? ' btn--done' : ''}`}
          onClick={() => void copy(key, value)}
        >
          {done ? <CheckIcon /> : <CopyIcon />}
          {done ? t.copied : t.copy}
        </button>
      </div>
    )
  }

  return (
    <div
      className="modal"
      data-open={open}
      aria-hidden={!open}
      inert={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal__card glass" role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <header className="modal__head">
          <div>
            <h2 id="contact-title">{t.contact.title}</h2>
            <p className="muted">{t.contact.sub}</p>
          </div>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label={t.contact.closeAria}>
            <CloseIcon />
          </button>
        </header>

        <a className="btn btn--whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer noopener">
          <WhatsappIcon /> {t.contact.whatsapp}
        </a>

        {row('phone', <PhoneIcon />, t.contact.phone, profile.phone, `tel:${profile.phone.replace(/[^+\d]/g, '')}`)}
        {row('email', <MailIcon />, t.contact.email, profile.email, `mailto:${profile.email}`)}
        <button
          type="button"
          className="btn btn--ghost btn--compose"
          aria-expanded={composing}
          aria-controls="contact-form"
          onClick={() => setComposing((v) => !v)}
        >
          <SendIcon /> {composing ? t.contact.composeClose : t.contact.compose}
        </button>

        {composing && (
          <form id="contact-form" className="form" onSubmit={(e) => void send(e)}>
            <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
            <label>
              {t.contact.name}
              <input name="name" type="text" required autoComplete="name" maxLength={80} />
            </label>
            <label>
              {t.contact.yourEmail}
              <input name="email" type="email" required autoComplete="email" maxLength={120} />
            </label>
            <label>
              {t.contact.message}
              <textarea name="message" required rows={4} maxLength={1500} />
            </label>
            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              <SendIcon /> {status === 'sending' ? t.contact.sending : t.contact.send}
            </button>
            <p className="form__status" role="status" aria-live="polite" data-status={status}>
              {status === 'sent' &&
                (profile.formEndpoint ? t.contact.sent : t.contact.sentMail)}
              {status === 'error' && t.contact.error}
            </p>
          </form>
        )}

        <div className="modal__social">
          <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer noopener">
            <GithubIcon /> GitHub
          </a>
          <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer noopener">
            <LinkedinIcon /> LinkedIn
          </a>
          <a className="btn btn--ghost" href={localized.cv} download>
            <DownloadIcon /> {t.contact.cv}
          </a>
          <a className="btn btn--ghost" href={profile.lattes} target="_blank" rel="noreferrer noopener">
            Lattes
          </a>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {copied ? t.contact.copiedLive : failed ? t.contact.copyFailedLive : ''}
        </p>
        {failed && <p className="modal__error">{t.contact.copyFailed}</p>}
      </div>
    </div>
  )
}
