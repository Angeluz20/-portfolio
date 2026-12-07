import { useMemo } from 'react'
import { milestones, profile, skillAreas, skillCategories, skills, story, featuredRepos, type SkillCategory } from '../../data/portfolio'
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from './Icons'
import { RepoCard } from './RepoCard'
import { TechIcon } from './TechIcon'
import { Timeline } from './Timeline'

interface SimpleViewProps {
  onContact: () => void
}

const SECTIONS = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'stack', label: 'Stack' },
  { id: 'github', label: 'GitHub' },
  { id: 'contato', label: 'Contato' },
] as const

const whatsappUrl = `https://wa.me/${profile.phone.replace(/\D/g, '')}`

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function SimpleView({ onContact }: SimpleViewProps) {
  const groups = useMemo(
    () =>
      skillCategories
        .filter((c): c is SkillCategory => c !== 'Todas')
        .map((c) => ({ category: c, items: skills.filter((s) => s.category === c) })),
    [],
  )

  const origin = story[0]
  const experience = story[1]

  return (
    <div className="simple">
      <div className="simple__wrap">
        <section id="inicio" className="simple__section simple__section--hero" aria-label="Apresentação">
        <header className="simple__hero glass">
          <div className="simple__banner" aria-hidden="true" />
          <img className="simple__photo" src={profile.photo} alt={`Foto de ${profile.name}`} width={132} height={132} />
          <div>
            <h1 className="simple__name">{profile.name}</h1>
            <p className="simple__role">{profile.role}</p>
            <p className="simple__where">{profile.location}</p>
          </div>
          <p className="simple__bio">{profile.bio}</p>
          <div className="simple__actions">
            <button type="button" className="btn btn--primary" onClick={onContact}>
              <MailIcon /> Falar comigo
            </button>
            <a className="btn btn--ghost" href={profile.cv} download="Curriculo-Estevao-Angeluz.pdf">
              <DownloadIcon /> Currículo (PDF)
            </a>
            <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer noopener">
              <GithubIcon /> GitHub
            </a>
            <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer noopener">
              <LinkedinIcon /> LinkedIn
            </a>
          </div>
        </header>
        </section>

        <nav className="simple__nav glass" aria-label="Seções">
          {SECTIONS.map((s) => (
            <button key={s.id} type="button" className="chip" onClick={() => goTo(s.id)}>
              {s.label}
            </button>
          ))}
        </nav>

        <section id="sobre" className="simple__section" aria-labelledby="sobre-t">
          <h2 id="sobre-t" className="simple__title">Sobre mim</h2>
          <div className="simple__grid simple__grid--two">
          {origin && (
            <article className="simple__card glass">
              <h3>{origin.title}</h3>
              <p>{origin.text}</p>
              {origin.facts && (
                <ul className="story__facts">
                  {origin.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              )}
            </article>
          )}
          {experience && (
            <article className="simple__card glass">
              <h3>{experience.title}</h3>
              <p>{experience.text}</p>
              {experience.timeline && <Timeline items={experience.timeline} />}
            </article>
          )}
          </div>
        </section>

        <section id="projetos" className="simple__section" aria-labelledby="projetos-t">
          <h2 id="projetos-t" className="simple__title">Projetos</h2>
          <p className="simple__lead">São experiências reais em que atuei ou atuo ao longo da minha trajetória. Por confidencialidade (NDA), não posso expor os projetos em si, então conto o problema, as decisões técnicas e as tecnologias, sem dados nem telas dos clientes.</p>
          <div className="simple__grid simple__grid--projects">
            {milestones.map((m) => (
              <article key={m.id} className="simple__card simple__project glass" style={{ ['--tint' as string]: m.color }}>
                <span className="simple__badge">{m.category} · Experiência real · NDA</span>
                <h3>{m.title}</h3>
                <p>{m.problem}</p>
                <h4>Por dentro</h4>
                <ul>
                  {m.architecture.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <h4>Desafios</h4>
                <ul className="simple__challenges">
                  {m.challenges.map((c) => (
                    <li key={c.problem}>
                      <strong>{c.problem}</strong>
                      <span>{c.solution}</span>
                    </li>
                  ))}
                </ul>
                <ul className="hbubble__tags">
                  {m.stack.map((t) => (
                    <li key={t}>
                      <TechIcon name={t} size={14} />
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="simple__section" aria-labelledby="stack-t">
          <h2 id="stack-t" className="simple__title">O que sei fazer</h2>
          <div className="simple__grid simple__grid--stack">
            {groups.map(({ category, items }) => (
              <article key={category} className="simple__card glass">
                <h3>{skillAreas[category].title}</h3>
                <p>{skillAreas[category].text}</p>
                <ul className="pills">
                  {items.map((s) => (
                    <li key={s.name} className="pill">
                      <TechIcon name={s.name} />
                      {s.name}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="github" className="simple__section" aria-labelledby="github-t">
          <h2 id="github-t" className="simple__title">GitHub</h2>
          <div className="simple__grid simple__grid--repos">
            {featuredRepos.map((repo) => (
              <RepoCard key={repo.name} repo={repo} />
            ))}
          </div>
        </section>

        <section id="contato" className="simple__section" aria-labelledby="contato-t">
          <h2 id="contato-t" className="simple__title">Contato</h2>
          <article className="simple__card glass simple__contact">
            <p>Vamos construir juntos? Me chame por onde for melhor para você.</p>
            <div className="simple__actions">
              <button type="button" className="btn btn--primary" onClick={onContact}>
                <MailIcon /> Enviar mensagem
              </button>
              <a className="btn btn--whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer noopener">
                <WhatsappIcon /> WhatsApp
              </a>
              <a className="btn btn--ghost" href={profile.cv} download="Curriculo-Estevao-Angeluz.pdf">
                <DownloadIcon /> Currículo (PDF)
              </a>
              <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
                <MailIcon /> {profile.email}
              </a>
              <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer noopener">
                <LinkedinIcon /> LinkedIn
              </a>
            </div>
          </article>
        </section>

        <footer className="simple__foot">
          <div className="simple__foot-main">
            <strong>{profile.name}</strong>
            <span>{profile.role} · {profile.location}</span>
          </div>
          <nav className="simple__foot-links" aria-label="Links">
            <a href={profile.github} target="_blank" rel="noreferrer noopener">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn</a>
            <a href={profile.lattes} target="_blank" rel="noreferrer noopener">Lattes</a>
            <a href={`mailto:${profile.email}`}>E-mail</a>
          </nav>
          <div className="simple__foot-end">
            <small>© {new Date().getFullYear()} {profile.name} · Feito com React e Three.js</small>
            <button type="button" className="chip" onClick={() => goTo('inicio')}>Voltar ao topo ↑</button>
          </div>
        </footer>
      </div>
    </div>
  )
}
