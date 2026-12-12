// Todas as datas do app são guardadas como texto "AAAA-MM-DD".
// Esse formato pode ser comparado como string e não sofre com fuso horário.

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

export function paraChave(data) {
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

export function deChave(chave) {
  const [ano, mes, dia] = chave.split('-').map(Number)
  return new Date(ano, mes - 1, dia)
}

export function chaveDeHoje() {
  return paraChave(new Date())
}

export function somarDias(data, dias) {
  const nova = new Date(data)
  nova.setDate(nova.getDate() + dias)
  return nova
}

// Semana começando no domingo, como nos calendários brasileiros
export function inicioDaSemana(data) {
  const nova = new Date(data.getFullYear(), data.getMonth(), data.getDate())
  nova.setDate(nova.getDate() - nova.getDay())
  return nova
}

export function formatarData(chave) {
  return deChave(chave).toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// Monta as colunas da grade: cada coluna é uma semana com 7 dias.
export function construirSemanas(totalSemanas) {
  const hoje = chaveDeHoje()
  const primeiroDia = somarDias(inicioDaSemana(new Date()), -(totalSemanas - 1) * 7)
  const semanas = []

  for (let s = 0; s < totalSemanas; s++) {
    const dias = []
    let mes = null

    for (let d = 0; d < 7; d++) {
      const data = somarDias(primeiroDia, s * 7 + d)
      const chave = paraChave(data)
      if (data.getDate() === 1) mes = MESES[data.getMonth()]
      dias.push({ chave, futuro: chave > hoje })
    }

    semanas.push({ dias, mes })
  }

  return semanas
}
