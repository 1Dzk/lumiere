import { request } from './client.js'

export function listar() {
  return request('/streamings-seguidos', { auth: true })
}

export function adicionar(nomeStreaming) {
  return request('/streamings-seguidos', { method: 'POST', body: { nomeStreaming }, auth: true })
}

export function remover(id) {
  return request(`/streamings-seguidos/${id}`, { method: 'DELETE', auth: true })
}
