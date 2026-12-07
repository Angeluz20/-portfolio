import { useT } from '../../i18n'
import { ArrowRightIcon } from './Icons'

interface StartGuideProps {
  open: boolean
  onStart: () => void
}

export function StartGuide({ open, onStart }: StartGuideProps) {
  const t = useT()
  return (
    <div className="start" data-open={open} aria-hidden={!open}>
      <div className="start__card glass">
        <span className="start__avatar" aria-hidden="true">Z</span>
        <p className="start__text">
          <strong>{t.start.title}</strong>
          <span>{t.start.text}</span>
        </p>
        <button type="button" className="btn btn--primary start__btn" onClick={onStart} tabIndex={open ? 0 : -1}>
          {t.start.button} <ArrowRightIcon />
        </button>
      </div>
    </div>
  )
}
