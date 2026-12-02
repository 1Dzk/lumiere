import { request } from './client.js'

export function emAlta() {
  return request('/catalogo/em-alta')
}

export function buscar(titulo) {
  return request(`/catalogo/busca?titulo=${encodeURIComponent(titulo)}`)
}

const caminhoPorTipo = (tipo) => (tipo === 'SERIE' ? 'series' : 'filmes')

export function detalhe(tipo, id) {
  return request(`/catalogo/${caminhoPorTipo(tipo)}/${id}`)
}

export function streamings(tipo, id, regiao = 'BR') {
  return request(`/catalogo/${caminhoPorTipo(tipo)}/${id}/streamings?regiao=${regiao}`)
}

export function generos() {
  return request('/catalogo/generos')
}

export function provedores(regiao = 'BR') {
  return request(`/catalogo/provedores?regiao=${regiao}`)
}

export function descobrir({ tipo, genero, pagina = 1 } = {}) {
  const params = new URLSearchParams({ pagina: String(pagina) })
  if (tipo) params.set('tipo', tipo)
  if (genero) params.set('genero', String(genero))
  return request(`/catalogo/descobrir?${params.toString()}`)
}
