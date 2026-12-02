import { request } from './client.js'

// lumiere-notificacoes não tem Spring Security: o endpoint é público e devolve o
// histórico de todos os usuários — o filtro por usuário logado é feito no front.
export function listarEnviadas() {
  return request('/notificacoes/enviadas')
}
