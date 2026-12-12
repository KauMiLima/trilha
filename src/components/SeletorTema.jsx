import { IconeLua, IconeMonitor, IconeSol } from './Icones'

const OPCOES = [
  { valor: 'claro', rotulo: 'Tema claro', Icone: IconeSol },
  { valor: 'escuro', rotulo: 'Tema escuro', Icone: IconeLua },
  { valor: 'sistema', rotulo: 'Seguir o sistema', Icone: IconeMonitor },
]

export default function SeletorTema({ tema, onMudar }) {
  return (
    <div className="seletor-tema" role="group" aria-label="Tema">
      {OPCOES.map(({ valor, rotulo, Icone }) => (
        <button
          key={valor}
          type="button"
          aria-pressed={tema === valor}
          aria-label={rotulo}
          title={rotulo}
          onClick={() => onMudar(valor)}
        >
          <Icone tamanho={15} />
        </button>
      ))}
    </div>
  )
}
