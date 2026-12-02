export const opcoesOrdenacao = [
  { value: 'recente', label: 'Adicionado recentemente' },
  { value: 'nome', label: 'Nome (A-Z)' },
  { value: 'nota', label: 'Nota (maior primeiro)' },
]

export function ordenarTitulos(titulos, criterio) {
  const copia = [...titulos]

  switch (criterio) {
    case 'nome':
      return copia.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'))
    case 'nota':
      return copia.sort((a, b) => (b.notaMedia ?? 0) - (a.notaMedia ?? 0))
    case 'recente':
    default:
      return copia.sort((a, b) => new Date(b.criadoEm) - new Date(a.criadoEm))
  }
}
