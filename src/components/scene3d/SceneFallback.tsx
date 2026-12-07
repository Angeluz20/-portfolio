import { FolderIcon, MailIcon, UserIcon } from '../ui/Icons'

interface SceneFallbackProps {
  onProjects: () => void
  onAbout: () => void
  onContact: () => void
}

export function SceneFallback({ onProjects, onAbout, onContact }: SceneFallbackProps) {
  const items = [
    { key: 'about', title: 'Sobre mim', short: 'Trajetória e experiências', icon: <UserIcon />, tint: '#5b5bd6', onClick: onAbout },
    { key: 'projects', title: 'Projetos', short: 'Repositórios no GitHub', icon: <FolderIcon />, tint: '#ff7a59', onClick: onProjects },
    { key: 'contact', title: 'Contato', short: 'WhatsApp ou e-mail', icon: <MailIcon />, tint: '#3d8bff', onClick: onContact },
  ]

  return (
    <div className="fallback" role="region" aria-label="Portfólio (versão sem 3D)">
      <div className="fallback__island" aria-hidden="true">
        <span className="fallback__cloud fallback__cloud--a" />
        <span className="fallback__cloud fallback__cloud--b" />
        <span className="fallback__top" />
        <span className="fallback__rock" />
      </div>
      <p className="fallback__msg">
        <strong>Não foi possível iniciar o cenário 3D.</strong> Seu navegador ou dispositivo não tem
        suporte a WebGL (ou ele está desativado). Você ainda pode explorar tudo pelos cartões abaixo.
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
