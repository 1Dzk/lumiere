import { request } from './client.js'

export function listar() {
  return request('/favoritos', { auth: true })
}

export function adicionar(tituloId, tipo) {
  return request('/favoritos', { method: 'POST', body: { tituloId, tipo }, auth: true })
}

export function remover(id) {
  return request(`/favoritos/${id}`, { method: 'DELETE', auth: true })
}
