import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useModal } from '../context/ModalContext.jsx'
import { MenuIcon, MoonIcon, SearchIcon, UserAvatarIcon } from './icons/Icons.jsx'
import NotificationBell from './NotificationBell.jsx'
import styles from './Header.module.css'

export default function Header({ menuAberto, onToggleMenu }) {
  const { usuario, logado, logout } = useAuth()
  const { abrirAuthModal } = useModal()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [busca, setBusca] = useState(searchParams.get('q') ?? '')

  function aoBuscar(evento) {
    evento.preventDefault()
    const termo = busca.trim()
    navigate(termo ? `/?q=${encodeURIComponent(termo)}` : '/')
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.brand}>
          <button
            onClick={onToggleMenu}
            className={styles.menuButton}
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
            aria-controls="menu-lateral"
          >
            <MenuIcon className={styles.menuIcon} />
          </button>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoGlow}>
              <MoonIcon className={styles.logoIcon} />
            </span>
            Lumiere
          </Link>
        </div>

        <form onSubmit={aoBuscar} className={styles.searchForm}>
          <SearchIcon className={styles.searchIcon} />
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar filmes e séries..."
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>
            Buscar
          </button>
        </form>

        <div className={styles.userArea}>
          {logado ? (
            <>
              <span className={styles.account}>
                <span className={styles.avatar}>
                  <UserAvatarIcon className={styles.avatarIcon} />
                </span>
                <span className={styles.greeting}>Olá, {usuario.nome}</span>
              </span>
              <NotificationBell />
              <button onClick={logout} className={styles.ghostButton}>
                Sair
              </button>
            </>
          ) : (
            <button onClick={abrirAuthModal} className={styles.primaryButton}>
              Entrar
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
