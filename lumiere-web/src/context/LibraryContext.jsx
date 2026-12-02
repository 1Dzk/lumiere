import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import * as favoritosApi from '../api/favoritos.js'
import * as desejosApi from '../api/desejos.js'
import * as streamingsApi from '../api/streamings.js'
import { ApiError } from '../api/client.js'
import { useAuth } from './AuthContext.jsx'
import { useToast } from './ToastContext.jsx'

const LibraryContext = createContext(null)

export function LibraryProvider({ children }) {
  const { logado } = useAuth()
  const { notificar } = useToast()
  const [favoritos, setFavoritos] = useState([])
  const [desejos, setDesejos] = useState([])
  const [streamingsSeguidos, setStreamingsSeguidos] = useState([])

  const recarregar = useCallback(async () => {
    if (!logado) return
    try {
      const [f, d, s] = await Promise.all([
        favoritosApi.listar(),
        desejosApi.listar(),
        streamingsApi.listar(),
      ])
      setFavoritos(f)
      setDesejos(d)
      setStreamingsSeguidos(s)
    } catch (erro) {
      if (erro instanceof ApiError) notificar(erro.message)
    }
  }, [logado, notificar])

  useEffect(() => {
    if (logado) {
      recarregar()
    } else {
      setFavoritos([])
      setDesejos([])
      setStreamingsSeguidos([])
    }
    // recarregar só deve rodar quando `logado` muda, não a cada nova referência da função
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logado])

  const toggleFavorito = useCallback(async (titulo) => {
    const existente = favoritos.find((f) => f.tituloId === titulo.id)
    try {
      if (existente) {
        await favoritosApi.remover(existente.id)
        setFavoritos((atual) => atual.filter((f) => f.id !== existente.id))
      } else {
        const novo = await favoritosApi.adicionar(titulo.id, titulo.tipo)
        setFavoritos((atual) => [...atual, novo])
      }
    } catch (erro) {
      if (erro instanceof ApiError) notificar(erro.message)
    }
  }, [favoritos, notificar])

  const toggleDesejo = useCallback(async (titulo) => {
    const existente = desejos.find((d) => d.tituloId === titulo.id)
    try {
      if (existente) {
        await desejosApi.remover(existente.id)
        setDesejos((atual) => atual.filter((d) => d.id !== existente.id))
      } else {
        const novo = await desejosApi.adicionar(titulo.id, titulo.tipo)
        setDesejos((atual) => [...atual, novo])
      }
    } catch (erro) {
      if (erro instanceof ApiError) notificar(erro.message)
    }
  }, [desejos, notificar])

  const adicionarStreaming = useCallback(async (nomeStreaming) => {
    try {
      const novo = await streamingsApi.adicionar(nomeStreaming)
      setStreamingsSeguidos((atual) => [...atual, novo])
    } catch (erro) {
      if (erro instanceof ApiError) notificar(erro.message)
    }
  }, [notificar])

  const removerStreaming = useCallback(async (id) => {
    try {
      await streamingsApi.remover(id)
      setStreamingsSeguidos((atual) => atual.filter((s) => s.id !== id))
    } catch (erro) {
      if (erro instanceof ApiError) notificar(erro.message)
    }
  }, [notificar])

  const valor = {
    favoritos,
    desejos,
    streamingsSeguidos,
    isFavorito: (tituloId) => favoritos.some((f) => f.tituloId === tituloId),
    isDesejo: (tituloId) => desejos.some((d) => d.tituloId === tituloId),
    toggleFavorito,
    toggleDesejo,
    adicionarStreaming,
    removerStreaming,
    recarregar,
  }

  return <LibraryContext.Provider value={valor}>{children}</LibraryContext.Provider>
}

export function useLibrary() {
  const contexto = useContext(LibraryContext)
  if (!contexto) throw new Error('useLibrary precisa estar dentro de <LibraryProvider>')
  return contexto
}
