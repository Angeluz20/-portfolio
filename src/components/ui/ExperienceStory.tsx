import { storyOrder } from '../../data/portfolio'
import { useContent, useT } from '../../i18n'

export function ExperienceStory() {
  const t = useT()
  const { experienceStories, experienceResults, milestones } = useContent()
  const chapters = storyOrder.flatMap((id) => {
    const milestone = milestones.find((m) => m.id === id)
    return milestone ? [{ milestone, paragraphs: experienceStories[id] }] : []
  })

  return (
    <ol className="tale">
      {chapters.map(({ milestone: m, paragraphs }, index) => {
        const [problem = '', ...solution] = paragraphs
        return (
          <li key={m.id} className="tale__chapter">
            <span className="tale__mark" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div className="tale__body">
              <small className="tale__kicker">{m.category}</small>
              <h3 className="tale__title">{m.title}</h3>
              <dl className="tale__rows">
                <div>
                  <dt>{t.about.problem}</dt>
                  <dd>{problem}</dd>
                </div>
                <div>
                  <dt>{t.about.solution}</dt>
                  <dd>{solution.join(' ')}</dd>
                </div>
                <div>
                  <dt>{t.about.result}</dt>
                  <dd>{experienceResults[m.id]}</dd>
                </div>
              </dl>
              <ul className="tale__tags" aria-label={m.stack.join(', ')}>
                {m.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
