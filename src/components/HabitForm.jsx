import { useEffect, useState } from 'react'
import { CORES, ICONES } from '../constants'

export default function HabitForm({ habito, onSalvar, onExcluir, onFechar }) {
  const editando = Boolean(habito)
  const [nome, setNome] = useState(habito?.nome ?? '')
  const [descricao, setDescricao] = useState(habito?.descricao ?? '')
  const [icone, setIcone] = useState(habito?.icone ?? ICONES[0])
  const [cor, setCor] = useState(habito?.cor ?? CORES[0].valor)
  const [tipo, setTipo] = useState(habito?.meta.tipo ?? 'diaria')
  const [vezes, setVezes] = useState(habito?.meta.vezes ?? 3)
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false)

  // Fecha com a tecla Esc
  useEffect(() => {
    function aoApertarTecla(e) {
      if (e.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', aoApertarTecla)
    return () => window.removeEventListener('keydown', aoApertarTecla)
  }, [onFechar])

  function enviar(e) {
    e.preventDefault()
    const nomeLimpo = nome.trim()
    if (!nomeLimpo) return
    const vezesValidas = Math.min(7, Math.max(1, Number(vezes) || 1))
    onSalvar({
      nome: nomeLimpo,
      descricao: descricao.trim(),
      icone,
      cor,
      meta: tipo === 'diaria' ? { tipo } : { tipo, vezes: vezesValidas },
    })
  }

  return (
    <div className="fundo-modal" onMouseDown={(e) => e.target === e.currentTarget && onFechar()}>
      <form
        className="modal"
        onSubmit={enviar}
        style={{ '--cor': cor }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal"
      >
        <div className="modal-topo">
          <span className="habito-icone" aria-hidden="true">{icone}</span>
          <h2 id="titulo-modal">{editando ? 'Editar hábito' : 'Novo hábito'}</h2>
        </div>

        <label className="campo">
          <span className="campo-rotulo">Nome</span>
          <input
            className="entrada"
            autoFocus
            required
            maxLength={40}
            placeholder="Beber 2 litros de água"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </label>

        <label className="campo">
          <span className="campo-rotulo">Descrição <em>opcional</em></span>
          <input
            className="entrada"
            maxLength={80}
            placeholder="Uma garrafa de manhã, outra à tarde"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </label>

        <fieldset className="campo">
          <legend className="campo-rotulo">Meta</legend>
          <div className="segmentos">
            <label className={tipo === 'diaria' ? 'ativo' : ''}>
              <input type="radio" name="tipo" checked={tipo === 'diaria'} onChange={() => setTipo('diaria')} />
              Todo dia
            </label>
            <label className={tipo === 'semanal' ? 'ativo' : ''}>
              <input type="radio" name="tipo" checked={tipo === 'semanal'} onChange={() => setTipo('semanal')} />
              Vezes por semana
            </label>
          </div>
          {tipo === 'semanal' && (
            <label className="vezes">
              <input
                className="entrada"
                type="number"
                min={1}
                max={7}
                value={vezes}
                onChange={(e) => setVezes(e.target.value)}
              />
              vezes por semana
            </label>
          )}
        </fieldset>

        <fieldset className="campo">
          <legend className="campo-rotulo">Cor</legend>
          <div className="opcoes-cor">
            {CORES.map((item) => (
              <button
                key={item.valor}
                type="button"
                className={`opcao-cor${item.valor === cor ? ' ativo' : ''}`}
                style={{ '--amostra': item.valor }}
                onClick={() => setCor(item.valor)}
                aria-label={item.nome}
                aria-pressed={item.valor === cor}
                title={item.nome}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="campo">
          <legend className="campo-rotulo">Ícone</legend>
          <div className="opcoes-icone">
            {ICONES.map((item) => (
              <button
                key={item}
                type="button"
                className={`opcao-icone${item === icone ? ' ativo' : ''}`}
                onClick={() => setIcone(item)}
                aria-pressed={item === icone}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="modal-acoes">
          {editando &&
            (confirmandoExclusao ? (
              <div className="confirmar">
                <span>Excluir este hábito e todo o histórico?</span>
                <div>
                  <button type="button" className="botao" onClick={() => setConfirmandoExclusao(false)}>
                    Manter
                  </button>
                  <button type="button" className="botao perigo" onClick={onExcluir}>
                    Excluir
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" className="botao-texto perigo" onClick={() => setConfirmandoExclusao(true)}>
                Excluir hábito
              </button>
            ))}
          {!confirmandoExclusao && (
            <div className="modal-botoes">
              <button type="button" className="botao" onClick={onFechar}>
                Cancelar
              </button>
              <button type="submit" className="botao primario">
                {editando ? 'Salvar alterações' : 'Criar hábito'}
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  )
}
