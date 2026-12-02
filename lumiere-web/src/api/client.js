export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const AUTH_STORAGE_KEY = 'lumiere.auth'

export class ApiError extends Error {
  constructor(status, mensagem, erros) {
    super(mensagem)
    this.status = status
    this.erros = erros
  }
}

export function lerSessao() {
  const bruto = localStorage.getItem(AUTH_STORAGE_KEY)
  if (!bruto) return null
  try {
    return JSON.parse(bruto)
  } catch {
    return null
  }
}

export function salvarSessao(sessao) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessao))
}

export function limparSessao() {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}

/**
 * @param {string} path
 * @param {{method?: string, body?: unknown, auth?: boolean}} opcoes
 */
export async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  if (auth) {
    const sessao = lerSessao()
    if (sessao?.token) headers['Authorization'] = `Bearer ${sessao.token}`
  }

  const resposta = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (resposta.status === 204) return null

  const temCorpo = resposta.headers.get('content-length') !== '0'
  const dados = temCorpo ? await resposta.json().catch(() => null) : null

  if (!resposta.ok) {
    if (auth && (resposta.status === 401 || resposta.status === 403)) {
      window.dispatchEvent(new CustomEvent('lumiere:unauthorized'))
    }
    throw new ApiError(resposta.status, dados?.mensagem ?? 'Erro inesperado', dados?.erros)
  }

  return dados
}
