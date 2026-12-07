import { experienceStories, milestones, storyOrder } from '../../data/portfolio'
import { TechIcon } from './TechIcon'

export function ExperienceStory() {
  const chapters = storyOrder.flatMap((id) => {
    const milestone = milestones.find((m) => m.id === id)
    return milestone ? [{ milestone, paragraphs: experienceStories[id] }] : []
  })

  return (
    <ol className="tale">
      {chapters.map(({ milestone: m, paragraphs }, index) => (
        <li key={m.id} className="tale__chapter" style={{ ['--tint' as string]: m.color }}>
          <span className="tale__mark" aria-hidden="true">{index + 1}</span>
          <div className="tale__body">
            <small className="tale__kicker">{m.category} · Experiência real</small>
            <h3 className="tale__title">{m.title}</h3>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <ul className="hbubble__tags">
              {m.stack.map((t) => (
                <li key={t}>
                  <TechIcon name={t} size={14} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}
