import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import * as authApi from '../api/auth.js'
import { lerSessao, salvarSessao, limparSessao } from '../api/client.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [sessao, setSessao] = useState(() => lerSessao())

  useEffect(() => {
    const aoDeslogarForcado = () => {
      limparSessao()
      setSessao(null)
    }
    window.addEventListener('lumiere:unauthorized', aoDeslogarForcado)
    return () => window.removeEventListener('lumiere:unauthorized', aoDeslogarForcado)
  }, [])

  const login = useCallback(async (email, senha) => {
    const resposta = await authApi.login(email, senha)
    const novaSessao = { token: resposta.token, usuario: resposta.usuario }
    salvarSessao(novaSessao)
    setSessao(novaSessao)
    return novaSessao
  }, [])

  const registrar = useCallback(async (nome, email, senha) => {
    await authApi.registrar(nome, email, senha)
    return login(email, senha)
  }, [login])

  const logout = useCallback(() => {
    limparSessao()
    setSessao(null)
  }, [])

  const valor = {
    usuario: sessao?.usuario ?? null,
    token: sessao?.token ?? null,
    logado: Boolean(sessao?.token),
    login,
    registrar,
    logout,
  }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const contexto = useContext(AuthContext)
  if (!contexto) throw new Error('useAuth precisa estar dentro de <AuthProvider>')
  return contexto
}
