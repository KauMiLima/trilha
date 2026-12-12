import { useMemo } from 'react'
import HabitGrid from './HabitGrid'
import { IconeCheck, IconeLapis } from './Icones'
import { chaveDeHoje } from '../utils/dates'
import { calcularCaminhada, calcularMelhorCaminhada, progressoDaSemana } from '../utils/streak'

function Numero({ rotulo, valor, unidade }) {
  return (
    <div className="numero">
      <dt>{rotulo}</dt>
      <dd>
        {valor}
        {unidade && <span>{unidade}</span>}
      </dd>
    </div>
  )
}

export default function HabitCard({ habito, onAlternar, onEditar }) {
  const feitos = useMemo(() => new Set(habito.feitos), [habito.feitos])
  const hoje = chaveDeHoje()
  const feitoHoje = feitos.has(hoje)
  const semanal = habito.meta.tipo === 'semanal'

  const caminhada = calcularCaminhada(feitos, habito.meta)
  const melhor = calcularMelhorCaminhada(feitos, habito.meta)
  const unidade = (n) => (semanal ? (n === 1 ? 'semana' : 'semanas') : n === 1 ? 'dia' : 'dias')
  const textoMeta = semanal ? `${habito.meta.vezes}× por semana` : 'Todo dia'

  return (
    <article className="habito" style={{ '--cor': habito.cor }}>
      <header className="habito-cabecalho">
        <span className="habito-icone" aria-hidden="true">
          {habito.icone}
        </span>

        <div className="habito-titulo">
          <h2>{habito.nome}</h2>
          <p>{habito.descricao || textoMeta}</p>
        </div>

        <button
          type="button"
          className={`marcar${feitoHoje ? ' feito' : ''}`}
          onClick={() => onAlternar(hoje)}
          aria-pressed={feitoHoje}
          aria-label={feitoHoje ? `${habito.nome}: feito hoje. Desmarcar` : `Marcar ${habito.nome} como feito hoje`}
        >
          <IconeCheck tamanho={16} />
          <span>{feitoHoje ? 'Feito hoje' : 'Marcar hoje'}</span>
        </button>

        <button type="button" className="botao-icone" onClick={onEditar} aria-label={`Editar ${habito.nome}`}>
          <IconeLapis tamanho={16} />
        </button>
      </header>

      <HabitGrid feitos={feitos} onAlternar={onAlternar} />

      <dl className="habito-numeros">
        <Numero rotulo="Caminhada atual" valor={caminhada.valor} unidade={unidade(caminhada.valor)} />
        <Numero rotulo="Melhor caminhada" valor={melhor} unidade={unidade(melhor)} />
        {semanal && (
          <Numero rotulo="Nesta semana" valor={progressoDaSemana(feitos)} unidade={`de ${habito.meta.vezes}`} />
        )}
        <Numero rotulo="Total" valor={habito.feitos.length} unidade={habito.feitos.length === 1 ? 'dia' : 'dias'} />
      </dl>
    </article>
  )
}
