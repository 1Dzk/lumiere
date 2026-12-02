import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { CloseIcon, GridIcon, HeartIcon, MoonIcon, StarIcon, TvIcon } from './icons/Icons.jsx'
import styles from './NavTabs.module.css'

const abas = [
  { to: '/', label: 'Catálogo', fim: true, Icon: GridIcon },
  { to: '/favoritos', label: 'Favoritos', Icon: HeartIcon },
  { to: '/desejos', label: 'Desejos', Icon: StarIcon },
  { to: '/streamings', label: 'Streamings', Icon: TvIcon },
]

export default function NavTabs({ aberto, onFechar }) {
  // Esc fecha a gaveta e a página atrás não rola enquanto ela está aberta
  useEffect(() => {
    if (!aberto) return undefined

    function aoApertarTecla(evento) {
      if (evento.key === 'Escape') onFechar()
    }

    document.addEventListener('keydown', aoApertarTecla)
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', aoApertarTecla)
      document.body.style.overflow = overflowAnterior
    }
  }, [aberto, onFechar])

  return (
    <>
      <div
        className={`${styles.overlay} ${aberto ? styles.overlayAberto : ''}`}
        onClick={onFechar}
        aria-hidden="true"
      />
      <aside
        id="menu-lateral"
        className={`${styles.sidebar} ${aberto ? styles.sidebarAberta : ''}`}
        aria-label="Menu principal"
        aria-hidden={!aberto}
      >
        <div className={styles.topo}>
          <Link to="/" onClick={onFechar} className={styles.logo}>
            <MoonIcon className={styles.logoIcon} />
            Lumiere
          </Link>
          <button onClick={onFechar} className={styles.fechar} aria-label="Fechar menu">
            <CloseIcon className={styles.fecharIcon} />
          </button>
        </div>

        <nav className={styles.nav}>
          {abas.map((aba) => (
            <NavLink
              key={aba.to}
              to={aba.to}
              end={aba.fim}
              onClick={onFechar}
              className={({ isActive }) => `${styles.tab} ${isActive ? styles.tabActive : ''}`}
            >
              <aba.Icon className={styles.tabIcon} />
              {aba.label}
            </NavLink>
          ))}
        </nav>

        <p className={styles.rodape}>Boa sessão, e bons sonhos.</p>
      </aside>
    </>
  )
}
