import { ChevronLeftIcon, ChevronRightIcon } from './icons/Icons.jsx'
import styles from './Pagination.module.css'

function paginasVisiveis(pagina, total) {
  const paginas = new Set([1, total, pagina - 1, pagina, pagina + 1])
  return [...paginas].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
}

export default function Pagination({ pagina, totalPaginas, onMudarPagina }) {
  if (totalPaginas <= 1) return null

  const visiveis = paginasVisiveis(pagina, totalPaginas)

  return (
    <nav className={styles.nav} aria-label="Paginação">
      <button
        onClick={() => onMudarPagina(pagina - 1)}
        disabled={pagina === 1}
        className={styles.arrowButton}
        aria-label="Página anterior"
      >
        <ChevronLeftIcon />
      </button>

      {visiveis.map((p, indice) => {
        const anterior = visiveis[indice - 1]
        const pularNumeros = anterior != null && p - anterior > 1
        return (
          <span key={p} style={{ display: 'contents' }}>
            {pularNumeros && <span className={styles.ellipsis}>···</span>}
            <button
              onClick={() => onMudarPagina(p)}
              className={`${styles.pageButton} ${p === pagina ? styles.pageButtonActive : ''}`}
              aria-current={p === pagina}
            >
              {p}
            </button>
          </span>
        )
      })}

      <button
        onClick={() => onMudarPagina(pagina + 1)}
        disabled={pagina === totalPaginas}
        className={styles.arrowButton}
        aria-label="Próxima página"
      >
        <ChevronRightIcon />
      </button>
    </nav>
  )
}
