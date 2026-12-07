import { useCallback, useEffect, useState } from 'react'

export interface GithubRepo {
  id: number
  name: string
  description: string | null
  language: string | null
  stargazers_count: number
  html_url: string
  pushed_at: string
  fork: boolean
}

type State =
  | { status: 'idle' | 'loading' }
  | { status: 'ready'; repos: GithubRepo[] }
  | { status: 'error'; message: string }

const cache = new Map<string, GithubRepo[]>()

export function useGithubRepos(user: string, enabled: boolean) {
  const [state, setState] = useState<State>(() => {
    const cached = cache.get(user)
    return cached ? { status: 'ready', repos: cached } : { status: 'idle' }
  })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!enabled || cache.has(user)) return
    const controller = new AbortController()
    setState({ status: 'loading' })

    fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then(async (response) => {
        if (response.status === 403) throw new Error('Limite de requisições do GitHub atingido. Tente novamente mais tarde.')
        if (!response.ok) throw new Error(`O GitHub respondeu com erro ${response.status}.`)
        const data = (await response.json()) as GithubRepo[]
        const repos = data
          .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
        cache.set(user, repos)
        setState({ status: 'ready', repos })
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setState({
          status: 'error',
          message: error instanceof Error ? error.message : 'Não foi possível carregar os repositórios.',
        })
      })

    return () => controller.abort()
  }, [user, enabled, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { state, retry }
}
