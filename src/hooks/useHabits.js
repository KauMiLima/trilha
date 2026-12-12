import { useEffect, useState } from 'react'
import { chaveDeHoje } from '../utils/dates'
import { CORES, CORES_ANTIGAS, ICONES } from '../constants'

const CHAVE_STORAGE = 'trilha:habitos'

function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

// Garante que um hábito (ex.: vindo de um backup) tenha todos os campos
function normalizar(h) {
  if (!h || typeof h.nome !== 'string' || !h.nome.trim()) return null
  const vezes = Math.min(7, Math.max(1, Number(h.meta?.vezes) || 3))
  return {
    id: typeof h.id === 'string' ? h.id : gerarId(),
    nome: h.nome.trim(),
    descricao: typeof h.descricao === 'string' ? h.descricao : '',
    icone: typeof h.icone === 'string' ? h.icone : ICONES[0],
    cor: typeof h.cor === 'string' ? (CORES_ANTIGAS[h.cor] ?? h.cor) : CORES[0].valor,
    meta: h.meta?.tipo === 'semanal' ? { tipo: 'semanal', vezes } : { tipo: 'diaria' },
    criadoEm: typeof h.criadoEm === 'string' ? h.criadoEm : chaveDeHoje(),
    feitos: Array.isArray(h.feitos)
      ? [...new Set(h.feitos.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)))]
      : [],
  }
}

function carregar() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE)
    if (!salvo) return []
    return JSON.parse(salvo).map(normalizar).filter(Boolean)
  } catch {
    return []
  }
}

export function useHabits() {
  const [habitos, setHabitos] = useState(carregar)

  // Sempre que a lista muda, salva no navegador
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(habitos))
    } catch {
      // armazenamento cheio ou bloqueado: o app continua funcionando na sessão
    }
  }, [habitos])

  function adicionar(dados) {
    const novo = normalizar({ ...dados, id: gerarId(), criadoEm: chaveDeHoje(), feitos: [] })
    if (novo) setHabitos((lista) => [...lista, novo])
  }

  function editar(id, dados) {
    setHabitos((lista) => lista.map((h) => (h.id === id ? normalizar({ ...h, ...dados }) : h)))
  }

  function remover(id) {
    setHabitos((lista) => lista.filter((h) => h.id !== id))
  }

  function alternarDia(id, chave) {
    setHabitos((lista) =>
      lista.map((h) => {
        if (h.id !== id) return h
        const feitos = h.feitos.includes(chave)
          ? h.feitos.filter((d) => d !== chave)
          : [...h.feitos, chave]
        return { ...h, feitos }
      }),
    )
  }

  function substituirTudo(lista) {
    setHabitos(lista.map(normalizar).filter(Boolean))
  }

  return { habitos, adicionar, editar, remover, alternarDia, substituirTudo }
}
