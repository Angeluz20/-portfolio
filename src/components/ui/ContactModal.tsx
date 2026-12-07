import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { profile } from '../../data/portfolio'
import { useEscape } from '../../hooks/useEscape'
import { CheckIcon, CloseIcon, CopyIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, SendIcon, WhatsappIcon } from './Icons'

interface ContactModalProps {
  open: boolean
  onClose: () => void
}

type CopyKey = 'email' | 'phone'
type SendStatus = 'idle' | 'sending' | 'sent' | 'error'

const whatsappUrl = `https://wa.me/${profile.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
  `Olá, ${profile.name.split(' ')[0]}! Vi seu portfólio e gostaria de conversar.`,
)}`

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
  const [copied, setCopied] = useState<CopyKey | null>(null)
  const [failed, setFailed] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const timer = useRef<number>(0)
  const [composing, setComposing] = useState(false)
  const [status, setStatus] = useState<SendStatus>('idle')

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (String(data.get('_gotcha') ?? '')) return
    const name = String(data.get('name') ?? '').trim()
    const from = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !from || !message) return

    if (!profile.formEndpoint) {
      const subject = encodeURIComponent(`Contato pelo portfólio — ${name}`)
      const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email: from, message, _subject: `Contato pelo portfólio — ${name}` }),
      })
      if (!response.ok) throw new Error(String(response.status))
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  useEscape(open, onClose)

  useEffect(() => {
    if (open) closeRef.current?.focus()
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
          {done ? 'Copiado!' : 'Copiar'}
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
            <h2 id="contact-title">Vamos conversar?</h2>
            <p className="muted">Respondo em até 1 dia útil.</p>
          </div>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Fechar contato">
            <CloseIcon />
          </button>
        </header>

        <a className="btn btn--whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer noopener">
          <WhatsappIcon /> Conversar no WhatsApp
        </a>

        {row('phone', <PhoneIcon />, 'Telefone', profile.phone, `tel:${profile.phone.replace(/[^+\d]/g, '')}`)}
        {row('email', <MailIcon />, 'E-mail', profile.email, `mailto:${profile.email}`)}
        <button
          type="button"
          className="btn btn--ghost btn--compose"
          aria-expanded={composing}
          aria-controls="contact-form"
          onClick={() => setComposing((v) => !v)}
        >
          <SendIcon /> {composing ? 'Fechar mensagem' : 'Escrever mensagem pelo site'}
        </button>

        {composing && (
          <form id="contact-form" className="form" onSubmit={(e) => void send(e)}>
            <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
            <label>
              Seu nome
              <input name="name" type="text" required autoComplete="name" maxLength={80} />
            </label>
            <label>
              Seu e-mail
              <input name="email" type="email" required autoComplete="email" maxLength={120} />
            </label>
            <label>
              Mensagem
              <textarea name="message" required rows={4} maxLength={1500} />
            </label>
            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              <SendIcon /> {status === 'sending' ? 'Enviando…' : 'Enviar mensagem'}
            </button>
            <p className="form__status" role="status" aria-live="polite" data-status={status}>
              {status === 'sent' &&
                (profile.formEndpoint ? 'Mensagem enviada! Obrigado pelo contato.' : 'Abrindo seu app de e-mail…')}
              {status === 'error' && 'Não foi possível enviar. Tente pelo e-mail ou WhatsApp.'}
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
          <a className="btn btn--ghost" href={profile.cv} download="Curriculo-Estevao-Angeluz.pdf">
            <DownloadIcon /> Currículo
          </a>
          <a className="btn btn--ghost" href={profile.lattes} target="_blank" rel="noreferrer noopener">
            Lattes
          </a>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {copied ? 'Copiado para a área de transferência' : failed ? 'Não foi possível copiar' : ''}
        </p>
        {failed && <p className="modal__error">Não foi possível copiar automaticamente. Selecione o texto manualmente.</p>}
      </div>
    </div>
  )
}
