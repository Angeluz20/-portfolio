import { story } from '../../data/portfolio'

interface IslandTimelineProps {
  visible: boolean
  onOpen: () => void
}

export function IslandTimeline({ visible, onOpen }: IslandTimelineProps) {
  const items = story.find((step) => step.timeline)?.timeline ?? []

  return (
    <nav className="traj glass" data-visible={visible} aria-label="Minha trajetória" inert={!visible}>
      <h2 className="traj__title">Minha trajetória</h2>
      <ol className="traj__list">
        {items.map((item, index) => (
          <li key={item.period} className="traj__item" data-current={item.period.includes('hoje')} data-last={index === items.length - 1}>
            <button type="button" className="traj__btn" onClick={onOpen} title="Ver mais em Sobre mim">
              <span className="traj__dot" aria-hidden="true" />
              <span className="traj__text">
                <small>{item.period}</small>
                <strong>{item.title}</strong>
                <em>{item.place}</em>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
