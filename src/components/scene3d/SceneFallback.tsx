import { milestones, type MilestoneId } from '../../data/portfolio'
import { MilestoneIcon } from '../ui/Icons'

interface SceneFallbackProps {
  selectedId: MilestoneId | null
  onSelect: (id: MilestoneId) => void
}

export function SceneFallback({ selectedId, onSelect }: SceneFallbackProps) {
  return (
    <div className="fallback" role="region" aria-label="Projetos (versão sem 3D)">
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
        {milestones.map((m) => (
          <li key={m.id}>
            <button
              type="button"
              className="fallback__card"
              aria-pressed={selectedId === m.id}
              style={{ ['--tint' as string]: m.color }}
              onClick={() => onSelect(m.id)}
            >
              <span className="fallback__icon"><MilestoneIcon id={m.id} /></span>
              <span className="fallback__title">{m.title}</span>
              <span className="fallback__short">{m.short}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
