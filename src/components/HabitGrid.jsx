import { useEffect, useMemo, useRef } from 'react'
import { construirSemanas, chaveDeHoje, formatarData } from '../utils/dates'
import { SEMANAS_NA_GRADE } from '../constants'

// Rótulos das linhas (semana começa no domingo)
const DIAS = ['', 'Seg', '', 'Qua', '', 'Sex', '']

export default function HabitGrid({ feitos, onAlternar }) {
  const rolagemRef = useRef(null)
  const hoje = chaveDeHoje()
  const semanas = useMemo(() => construirSemanas(SEMANAS_NA_GRADE), [hoje])

  // Começa mostrando as semanas mais recentes (lado direito)
  useEffect(() => {
    const rolagem = rolagemRef.current
    if (rolagem) rolagem.scrollLeft = rolagem.scrollWidth
  }, [])

  return (
    <div className="grade">
      <div className="grade-dias" aria-hidden="true">
        <span className="grade-mes" />
        {DIAS.map((dia, i) => (
          <span key={i}>{dia}</span>
        ))}
      </div>

      <div className="grade-rolagem" ref={rolagemRef}>
        {semanas.map((semana) => (
          <div className="grade-coluna" key={semana.dias[0].chave}>
            <span className="grade-mes">{semana.mes ?? ''}</span>
            {semana.dias.map((dia) => {
              const feito = feitos.has(dia.chave)
              const classes = ['tile', feito && 'feito', dia.chave === hoje && 'hoje']
                .filter(Boolean)
                .join(' ')
              return (
                <button
                  key={dia.chave}
                  type="button"
                  className={classes}
                  disabled={dia.futuro}
                  title={formatarData(dia.chave)}
                  aria-label={`${formatarData(dia.chave)}${feito ? ', concluído' : ''}`}
                  aria-pressed={feito}
                  onClick={() => onAlternar(dia.chave)}
                />
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
