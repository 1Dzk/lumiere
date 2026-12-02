import { request } from './client.js'

export function login(email, senha) {
  return request('/auth/login', { method: 'POST', body: { email, senha } })
}

export function registrar(nome, email, senha) {
  return request('/auth/registro', { method: 'POST', body: { nome, email, senha } })
}
