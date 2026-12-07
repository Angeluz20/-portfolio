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

function apply(lang: Lang) {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  document.title = lang === 'pt' ? 'Estêvão Angeluz — Portfólio' : 'Estêvão Angeluz — Portfolio'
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
