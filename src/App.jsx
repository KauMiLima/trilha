import { useRef, useState } from 'react'
import Logo from './components/Logo'
import HabitCard from './components/HabitCard'
import HabitForm from './components/HabitForm'
import { IconeMais } from './components/Icones'
import SeletorTema from './components/SeletorTema'
import { useHabits } from './hooks/useHabits'
import { useTema } from './hooks/useTema'
import { chaveDeHoje } from './utils/dates'

function dataPorExtenso() {
  const texto = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

function App() {
  const { habitos, adicionar, editar, remover, alternarDia, substituirTudo } = useHabits()
  // null = formulário fechado | { habito: null } = novo | { habito } = editando
  const [formulario, setFormulario] = useState(null)
  const arquivoRef = useRef(null)
  const [tema, setTema] = useTema()

  const hoje = chaveDeHoje()
  const total = habitos.length
  const feitosHoje = habitos.filter((h) => h.feitos.includes(hoje)).length
  const faltam = total - feitosHoje

  let titulo = 'Comece sua trilha'
  if (total > 0 && faltam === 0) titulo = 'Tudo feito por hoje'
  else if (total > 0) titulo = `${faltam} ${faltam === 1 ? 'hábito' : 'hábitos'} para hoje`

  const abrirNovo = () => setFormulario({ habito: null })

  function salvar(dados) {
    if (formulario.habito) editar(formulario.habito.id, dados)
    else adicionar(dados)
    setFormulario(null)
  }

  function excluir() {
    remover(formulario.habito.id)
    setFormulario(null)
  }

  function exportar() {
    const conteudo = JSON.stringify({ app: 'trilha', versao: 1, exportadoEm: new Date().toISOString(), habitos }, null, 2)
    const url = URL.createObjectURL(new Blob([conteudo], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `trilha-backup-${hoje}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function importar(arquivo) {
    try {
      const dados = JSON.parse(await arquivo.text())
      const lista = Array.isArray(dados) ? dados : dados.habitos
      if (!Array.isArray(lista)) throw new Error('formato inválido')
      const ok = window.confirm(`Substituir seus hábitos atuais pelos ${lista.length} do backup?`)
      if (ok) substituirTudo(lista)
    } catch {
      window.alert('Esse arquivo não é um backup do Trilha. Escolha o arquivo .json gerado em "Exportar backup".')
    }
  }

  return (
    <div className="app">
      <header className="topo">
        <div className="marca">
          <Logo />
          <span>Trilha</span>
        </div>
        <div className="topo-acoes">
          <SeletorTema tema={tema} onMudar={setTema} />
          <button type="button" className="botao primario" onClick={abrirNovo}>
            <IconeMais tamanho={16} />
            Novo hábito
          </button>
        </div>
      </header>

      <section className="dia" aria-live="polite">
        <p className="dia-data">{dataPorExtenso()}</p>
        <h1 className="dia-titulo">{titulo}</h1>
        {total > 0 ? (
          <div className="dia-progresso">
            <div
              className="barra"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={feitosHoje}
              aria-label="Hábitos concluídos hoje"
            >
              <div style={{ width: `${(feitosHoje / total) * 100}%` }} />
            </div>
            <span>
              {feitosHoje} de {total} concluídos
            </span>
          </div>
        ) : (
          <div className="dia-vazio">
            <p>Crie um hábito e marque cada dia em que você o cumprir. A grade vai mostrando sua constância ao longo do ano.</p>
            <button type="button" className="botao primario" onClick={abrirNovo}>
              <IconeMais tamanho={16} />
              Criar primeiro hábito
            </button>
          </div>
        )}
      </section>

      {total > 0 && (
        <main className="folha">
          {habitos.map((habito) => (
            <HabitCard
              key={habito.id}
              habito={habito}
              onAlternar={(chave) => alternarDia(habito.id, chave)}
              onEditar={() => setFormulario({ habito })}
            />
          ))}
        </main>
      )}

      <footer className="rodape">
        <p>Seus dados ficam salvos só neste navegador. Exporte um backup de vez em quando.</p>
        <div>
          <button type="button" className="botao-texto" onClick={exportar} disabled={total === 0}>
            Exportar backup
          </button>
          <button type="button" className="botao-texto" onClick={() => arquivoRef.current.click()}>
            Importar backup
          </button>
        </div>
        <input
          ref={arquivoRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => {
            const arquivo = e.target.files[0]
            if (arquivo) importar(arquivo)
            e.target.value = ''
          }}
        />
      </footer>

      {formulario && (
        <HabitForm
          habito={formulario.habito}
          onSalvar={salvar}
          onExcluir={excluir}
          onFechar={() => setFormulario(null)}
        />
      )}
    </div>
  )
}

export default App
