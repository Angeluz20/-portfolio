import { useT } from '../../i18n'
import { FolderIcon, MailIcon, UserIcon } from '../ui/Icons'

interface SceneFallbackProps {
  onProjects: () => void
  onAbout: () => void
  onContact: () => void
}

export function SceneFallback({ onProjects, onAbout, onContact }: SceneFallbackProps) {
  const t = useT()
  const items = [
    { key: 'about', title: t.fallback.about[0], short: t.fallback.about[1], icon: <UserIcon />, tint: '#5b5bd6', onClick: onAbout },
    { key: 'projects', title: t.fallback.projects[0], short: t.fallback.projects[1], icon: <FolderIcon />, tint: '#ff7a59', onClick: onProjects },
    { key: 'contact', title: t.fallback.contact[0], short: t.fallback.contact[1], icon: <MailIcon />, tint: '#3d8bff', onClick: onContact },
  ]

  return (
    <div className="fallback" role="region" aria-label={t.fallback.aria}>
      <div className="fallback__island" aria-hidden="true">
        <span className="fallback__cloud fallback__cloud--a" />
        <span className="fallback__cloud fallback__cloud--b" />
        <span className="fallback__top" />
        <span className="fallback__rock" />
      </div>
      <p className="fallback__msg">
        <strong>{t.fallback.title}</strong> {t.fallback.text}
      </p>
      <ul className="fallback__grid">
        {items.map((item) => (
          <li key={item.key}>
            <button type="button" className="fallback__card" style={{ ['--tint' as string]: item.tint }} onClick={item.onClick}>
              <span className="fallback__icon">{item.icon}</span>
              <span className="fallback__title">{item.title}</span>
              <span className="fallback__short">{item.short}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
