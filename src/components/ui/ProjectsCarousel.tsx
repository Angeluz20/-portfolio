import { useCallback, useEffect, useRef, useState } from 'react'
import type { FeaturedRepo } from '../../data/portfolio'
import { useT } from '../../i18n'
import { RepoCard } from './RepoCard'

const AUTOPLAY_MS = 5500

interface ProjectsCarouselProps {
  repos: FeaturedRepo[]
}

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

export function ProjectsCarousel({ repos }: ProjectsCarouselProps) {
  const t = useT()
  const c = t.simple.carousel
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const reduced = useRef(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [index, setIndex] = useState(0)
  const [positions, setPositions] = useState(repos.length)
  const playing = !reduced.current
  const [hold, setHold] = useState(false)
  const [visible, setVisible] = useState(true)

  const measure = useCallback(() => {
    const track = trackRef.current
    const first = track?.children[0] as HTMLElement | undefined
    if (!track || !first) return
    const perView = Math.max(1, Math.round(track.clientWidth / first.offsetWidth))
    setPositions(Math.max(1, repos.length - perView + 1))
  }, [repos.length])

  useEffect(() => {
    measure()
    const track = trackRef.current
    if (!track || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    return () => ro.disconnect()
  }, [measure])

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current
      const slide = track?.children[i] as HTMLElement | undefined
      if (!track || !slide) return
      track.scrollTo({ left: slide.offsetLeft - (track.children[0] as HTMLElement).offsetLeft, behavior: reduced.current ? 'auto' : 'smooth' })
    },
    [],
  )

  const step = useCallback(
    (dir: 1 | -1) => {
      const next = index + dir
      goTo(next >= positions ? 0 : next < 0 ? positions - 1 : next)
    },
    [index, positions, goTo],
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const base = (track.children[0] as HTMLElement).offsetLeft
        let best = 0
        let bestDist = Infinity
        for (let i = 0; i < track.children.length; i++) {
          const d = Math.abs((track.children[i] as HTMLElement).offsetLeft - base - track.scrollLeft)
          if (d < bestDist) {
            bestDist = d
            best = i
          }
        }
        setIndex(Math.min(best, positions - 1))
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      track.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [positions])

  useEffect(() => {
    if (!playing || hold || !visible || positions < 2) return
    const id = window.setInterval(() => {
      if (document.hidden) return
      step(1)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [playing, hold, visible, positions, step])

  return (
    <div
      ref={rootRef}
      className="pcar"
      role="region"
      aria-roledescription="carousel"
      aria-label={c.aria}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
      onTouchStart={() => setHold(true)}
      onTouchEnd={() => window.setTimeout(() => setHold(false), 4000)}
      onKeyDown={(e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
        e.preventDefault()
        e.nativeEvent.stopPropagation()
        step(e.key === 'ArrowRight' ? 1 : -1)
      }}
    >
      <ul ref={trackRef} className="pcar__track" aria-live={playing && !hold ? 'off' : 'polite'}>
        {repos.map((repo, i) => (
          <li key={repo.name} className="pcar__slide" data-active={i === index} role="group" aria-roledescription="slide" aria-label={c.slide(i + 1, repos.length)}>
            <RepoCard repo={repo} />
          </li>
        ))}
      </ul>
      <div className="pcar__controls">
        <button type="button" className="btn btn--ghost btn--icon" onClick={() => step(-1)} aria-label={c.prev}>
          <Chevron dir="left" />
        </button>
        <div className="pcar__dots">
          {Array.from({ length: positions }, (_, i) => (
            <button
              key={i}
              type="button"
              className="pcar__dot"
              aria-label={c.goTo(i + 1)}
              aria-current={i === index ? 'true' : undefined}
              data-active={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button type="button" className="btn btn--ghost btn--icon" onClick={() => step(1)} aria-label={c.next}>
          <Chevron dir="right" />
        </button>
      </div>
    </div>
  )
}
