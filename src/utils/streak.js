import { paraChave, deChave, somarDias, inicioDaSemana } from './dates'

function contarNaSemana(feitos, inicio) {
  let total = 0
  for (let i = 0; i < 7; i++) {
    if (feitos.has(paraChave(somarDias(inicio, i)))) total++
  }
  return total
}

// "Caminhada" = sequência atual (streak).
// Hoje ainda não feito não quebra a caminhada: o dia ainda não acabou.
export function calcularCaminhada(feitos, meta) {
  const hoje = new Date()

  if (meta.tipo === 'diaria') {
    let dia = feitos.has(paraChave(hoje)) ? hoje : somarDias(hoje, -1)
    let total = 0
    while (feitos.has(paraChave(dia))) {
      total++
      dia = somarDias(dia, -1)
    }
    return { valor: total, unidade: total === 1 ? 'dia' : 'dias' }
  }

  // Meta semanal: conta semanas seguidas em que a meta foi batida
  let semana = inicioDaSemana(hoje)
  if (contarNaSemana(feitos, semana) < meta.vezes) semana = somarDias(semana, -7)
  let total = 0
  while (contarNaSemana(feitos, semana) >= meta.vezes) {
    total++
    semana = somarDias(semana, -7)
  }
  return { valor: total, unidade: total === 1 ? 'semana' : 'semanas' }
}

export function progressoDaSemana(feitos) {
  return contarNaSemana(feitos, inicioDaSemana(new Date()))
}

// Maior caminhada já feita (recorde)
export function calcularMelhorCaminhada(feitos, meta) {
  if (feitos.size === 0) return 0

  let datas
  let passo

  if (meta.tipo === 'diaria') {
    datas = [...feitos].sort()
    passo = 1
  } else {
    // agrupa por semana e mantém só as semanas em que a meta foi batida
    const porSemana = new Map()
    for (const chave of feitos) {
      const semana = paraChave(inicioDaSemana(deChave(chave)))
      porSemana.set(semana, (porSemana.get(semana) ?? 0) + 1)
    }
    datas = [...porSemana].filter(([, total]) => total >= meta.vezes).map(([semana]) => semana).sort()
    passo = 7
  }

  if (datas.length === 0) return 0
  let melhor = 1
  let atual = 1
  for (let i = 1; i < datas.length; i++) {
    const esperado = paraChave(somarDias(deChave(datas[i - 1]), passo))
    atual = datas[i] === esperado ? atual + 1 : 1
    melhor = Math.max(melhor, atual)
  }
  return melhor
}
