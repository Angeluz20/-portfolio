import { ArrowRightIcon } from './Icons'

interface StartGuideProps {
  open: boolean
  onStart: () => void
}

export function StartGuide({ open, onStart }: StartGuideProps) {
  return (
    <div className="start" data-open={open} aria-hidden={!open}>
      <div className="start__card glass">
        <span className="start__avatar" aria-hidden="true">Z</span>
        <p className="start__text">
          <strong>Comece por aqui!</strong>
          <span>Clique em qualquer objeto da ilha ou deixe o Zulegna te guiar.</span>
        </p>
        <button type="button" className="btn btn--primary start__btn" onClick={onStart} tabIndex={open ? 0 : -1}>
          Começar o passeio <ArrowRightIcon />
        </button>
      </div>
    </div>
  )
}
