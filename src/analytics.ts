const MEASUREMENT_ID = 'G-9L6V00LWEC'
const STORAGE_KEY = 'portfolio-consent'

export const ANALYTICS_ENABLED = false

type Consent = 'granted' | 'denied' | null

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

let loaded = false

export function getConsent(): Consent {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

export function setConsent(value: Exclude<Consent, null>) {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    return
  }
  if (value === 'granted') loadAnalytics()
}

export function track(name: string, params: Record<string, string> = {}) {
  if (loaded && window.gtag) window.gtag('event', name, params)
}

function classify(link: HTMLAnchorElement): string | null {
  const href = link.href
  if (href.includes('github.com')) return 'click_github'
  if (href.includes('linkedin.com')) return 'click_linkedin'
  if (href.endsWith('.pdf')) return 'click_cv'
  if (href.startsWith('https://wa.me')) return 'click_whatsapp'
  if (href.startsWith('mailto:')) return 'click_email'
  if (href.includes('love-timeline')) return 'click_demo'
  return null
}

function onClick(event: MouseEvent) {
  const target = event.target
  if (!(target instanceof Element)) return
  const link = target.closest('a')
  if (link) {
    const name = classify(link)
    if (name) track(name)
    return
  }
  if (target.closest('.view-toggle')) track('toggle_view')
}

export function loadAnalytics() {
  if (!ANALYTICS_ENABLED || loaded || getConsent() !== 'granted') return
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', MEASUREMENT_ID, { anonymize_ip: true })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`
  document.head.appendChild(script)
  document.addEventListener('click', onClick, { capture: true })
}
