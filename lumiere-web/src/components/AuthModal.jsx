import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useModal } from '../context/ModalContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { ApiError } from '../api/client.js'
import { CloseIcon, LockIcon, MailIcon, MoonIcon, UserIcon } from './icons/Icons.jsx'
import styles from './AuthModal.module.css'

export default function AuthModal() {
  const { authModalAberto, fecharAuthModal } = useModal()
  const { login, registrar } = useAuth()
  const { notificar } = useToast()

  const [aba, setAba] = useState('login')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  const [loginEmail, setLoginEmail] = useState('')
  const [loginSenha, setLoginSenha] = useState('')

  const [registroNome, setRegistroNome] = useState('')
  const [registroEmail, setRegistroEmail] = useState('')
  const [registroSenha, setRegistroSenha] = useState('')

  if (!authModalAberto) return null

  function fechar() {
    setErro('')
    fecharAuthModal()
  }

  function trocarAba(novaAba) {
    setAba(novaAba)
    setErro('')
  }

  async function aoSubmeterLogin(evento) {
    evento.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      await login(loginEmail, loginSenha)
      notificar('Login feito com sucesso.', 'sucesso')
      fechar()
    } catch (e) {
      setErro(e instanceof ApiError ? e.message : 'Não foi possível entrar.')
    } finally {
      setCarregando(false)
    }
  }

  async function aoSubmeterRegistro(evento) {
    evento.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      await registrar(registroNome, registroEmail, registroSenha)
      notificar('Conta criada com sucesso.', 'sucesso')
      fechar()
    } catch (e) {
      setErro(e instanceof ApiError ? e.message : 'Não foi possível criar a conta.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className={styles.overlay} onClick={fechar}>
      <div className={styles.card} onClick={(e) => e.stopPropagation()}>
        <button onClick={fechar} className={styles.closeButton} aria-label="Fechar">
          <CloseIcon className={styles.closeIcon} />
        </button>

        <div className={styles.brand}>
          <span className={styles.brandGlow}>
            <MoonIcon className={styles.brandIcon} />
          </span>
          <h2 className={styles.brandTitle}>{aba === 'login' ? 'Bem-vindo de volta' : 'Crie sua conta'}</h2>
          <p className={styles.brandSubtitle}>
            {aba === 'login' ? 'Entre para favoritar e acompanhar títulos.' : 'Leva menos de um minuto.'}
          </p>
        </div>

        <div className={styles.tabs}>
          <div className={`${styles.indicator} ${aba === 'registro' ? styles.indicatorRight : ''}`} />
          <button
            onClick={() => trocarAba('login')}
            className={`${styles.tabButton} ${aba === 'login' ? styles.tabButtonActive : ''}`}
          >
            Entrar
          </button>
          <button
            onClick={() => trocarAba('registro')}
            className={`${styles.tabButton} ${aba === 'registro' ? styles.tabButtonActive : ''}`}
          >
            Criar conta
          </button>
        </div>

        {aba === 'login' ? (
          <form onSubmit={aoSubmeterLogin} className={styles.form}>
            <label className={styles.field}>
              E-mail
              <div className={styles.inputWrap}>
                <MailIcon className={styles.inputIcon} />
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className={styles.input}
                />
              </div>
            </label>
            <label className={styles.field}>
              Senha
              <div className={styles.inputWrap}>
                <LockIcon className={styles.inputIcon} />
                <input
                  type="password"
                  required
                  value={loginSenha}
                  onChange={(e) => setLoginSenha(e.target.value)}
                  className={styles.input}
                />
              </div>
            </label>
            {erro && <p className={styles.errorBox}>{erro}</p>}
            <button type="submit" disabled={carregando} className={styles.submitButton}>
              {carregando ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        ) : (
          <form onSubmit={aoSubmeterRegistro} className={styles.form}>
            <label className={styles.field}>
              Nome
              <div className={styles.inputWrap}>
                <UserIcon className={styles.inputIcon} />
                <input
                  type="text"
                  required
                  value={registroNome}
                  onChange={(e) => setRegistroNome(e.target.value)}
                  className={styles.input}
                />
              </div>
            </label>
            <label className={styles.field}>
              E-mail
              <div className={styles.inputWrap}>
                <MailIcon className={styles.inputIcon} />
                <input
                  type="email"
                  required
                  value={registroEmail}
                  onChange={(e) => setRegistroEmail(e.target.value)}
                  className={styles.input}
                />
              </div>
            </label>
            <label className={styles.field}>
              Senha (mín. 8 caracteres)
              <div className={styles.inputWrap}>
                <LockIcon className={styles.inputIcon} />
                <input
                  type="password"
                  required
                  minLength={8}
                  value={registroSenha}
                  onChange={(e) => setRegistroSenha(e.target.value)}
                  className={styles.input}
                />
              </div>
            </label>
            {erro && <p className={styles.errorBox}>{erro}</p>}
            <button type="submit" disabled={carregando} className={styles.submitButton}>
              {carregando ? 'Criando...' : 'Criar conta'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
