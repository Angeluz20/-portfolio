import { useSyncExternalStore } from 'react'

export type Lang = 'pt' | 'en'

const STORAGE_KEY = 'portfolio-lang'

function readInitial(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'pt' || stored === 'en') return stored
  } catch {
    return 'pt'
  }
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

let current: Lang = readInitial()
const listeners = new Set<() => void>()

const META = {
  pt: {
    title: 'Estêvão Angeluz — Portfólio',
    ogTitle: 'Estêvão Angeluz — Desenvolvedor Full Stack',
    description: 'Portfólio de Estêvão Angeluz — Desenvolvedor Full Stack (Web, Mobile, Smart TV & Sistemas).',
    ogDescription: 'Portfólio interativo em 3D: Web, Mobile, Smart TV & Sistemas.',
    locale: 'pt_BR',
  },
  en: {
    title: 'Estêvão Angeluz — Portfolio',
    ogTitle: 'Estêvão Angeluz — Full Stack Developer',
    description: 'Portfolio of Estêvão Angeluz — Full Stack Developer (Web, Mobile, Smart TV & Systems).',
    ogDescription: 'Interactive 3D portfolio: Web, Mobile, Smart TV & Systems.',
    locale: 'en_US',
  },
} as const

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function apply(lang: Lang) {
  const m = META[lang]
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  document.title = m.title
  setMeta('meta[name="description"]', 'name', 'description', m.description)
  setMeta('meta[property="og:title"]', 'property', 'og:title', m.ogTitle)
  setMeta('meta[property="og:description"]', 'property', 'og:description', m.ogDescription)
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', m.locale)
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', m.ogTitle)
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', m.ogDescription)
}
apply(current)

export function setLang(next: Lang) {
  if (next === current) return
  current = next
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
  }
  apply(next)
  listeners.forEach((listener) => listener())
}

export function toggleLang() {
  setLang(current === 'pt' ? 'en' : 'pt')
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, () => current)
}
