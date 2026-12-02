import { request } from './client.js'

export function listar() {
  return request('/desejos', { auth: true })
}

export function adicionar(tituloId, tipo) {
  return request('/desejos', { method: 'POST', body: { tituloId, tipo }, auth: true })
}

export function remover(id) {
  return request(`/desejos/${id}`, { method: 'DELETE', auth: true })
}
