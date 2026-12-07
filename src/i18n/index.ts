import { useMemo } from 'react'
import { getContent } from './content'
import { uiStrings } from './ui'
import { useLang } from './store'

export { setLang, toggleLang, useLang, type Lang } from './store'

export function useT() {
  return uiStrings[useLang()]
}

export function useContent() {
  const lang = useLang()
  return useMemo(() => getContent(lang), [lang])
}
