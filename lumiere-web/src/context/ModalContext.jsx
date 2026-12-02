import { createContext, useContext, useState } from 'react'

const ModalContext = createContext(null)

export function ModalProvider({ children }) {
  const [authModalAberto, setAuthModalAberto] = useState(false)

  const valor = {
    authModalAberto,
    abrirAuthModal: () => setAuthModalAberto(true),
    fecharAuthModal: () => setAuthModalAberto(false),
  }

  return <ModalContext.Provider value={valor}>{children}</ModalContext.Provider>
}

export function useModal() {
  const contexto = useContext(ModalContext)
  if (!contexto) throw new Error('useModal precisa estar dentro de <ModalProvider>')
  return contexto
}
