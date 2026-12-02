import { createContext, useCallback, useContext, useState } from 'react'
import styles from './Toast.module.css'

const ToastContext = createContext(null)

let proximoId = 1

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remover = useCallback((id) => {
    setToasts((atual) => atual.filter((t) => t.id !== id))
  }, [])

  const notificar = useCallback((mensagem, tipo = 'erro') => {
    const id = proximoId++
    setToasts((atual) => [...atual, { id, mensagem, tipo }])
    setTimeout(() => remover(id), 4000)
  }, [remover])

  return (
    <ToastContext.Provider value={{ notificar }}>
      {children}
      <div className={styles.container}>
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`${styles.toast} ${t.tipo === 'sucesso' ? styles.sucesso : styles.erro}`}
          >
            {t.mensagem}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const contexto = useContext(ToastContext)
  if (!contexto) throw new Error('useToast precisa estar dentro de <ToastProvider>')
  return contexto
}
