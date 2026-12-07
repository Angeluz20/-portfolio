import type { ExperienceItem } from '../../data/portfolio'
import { TechIcon } from './TechIcon'

export function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.period + item.title}>
          <span className="timeline__year">{item.period}</span>
          <strong className="timeline__title">{item.title}</strong>
          <span className="timeline__place">{item.place}</span>
          <span className="timeline__text">{item.text}</span>
          {item.tags && (
            <ul className="timeline__tags">
              {item.tags.map((tag) => (
                <li key={tag}>
                  <TechIcon name={tag} size={13} />
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}
