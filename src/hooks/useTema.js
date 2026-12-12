import { useEffect, useState } from 'react'

const CHAVE_STORAGE = 'trilha:tema'
const TEMAS = ['claro', 'escuro', 'sistema']

function carregar() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE)
    return TEMAS.includes(salvo) ? salvo : 'sistema'
  } catch {
    return 'sistema'
  }
}

// Guarda a escolha de tema e aplica no <html data-tema="...">
export function useTema() {
  const [tema, setTema] = useState(carregar)

  useEffect(() => {
    const raiz = document.documentElement
    if (tema === 'sistema') delete raiz.dataset.tema
    else raiz.dataset.tema = tema

    // cor da barra do navegador no celular
    const escuro =
      tema === 'escuro' || (tema === 'sistema' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute('content', escuro ? '#0E1311' : '#F2F4F3')
    })

    try {
      localStorage.setItem(CHAVE_STORAGE, tema)
    } catch {
      // sem armazenamento: o tema vale só nesta sessão
    }
  }, [tema])

  return [tema, setTema]
}
