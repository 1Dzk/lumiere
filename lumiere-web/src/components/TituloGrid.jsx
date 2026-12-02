import { useEffect, useState } from 'react'
import TituloCard from './TituloCard.jsx'
import Pagination from './Pagination.jsx'
import { SearchIcon } from './icons/Icons.jsx'
import styles from './TituloGrid.module.css'

const ITENS_POR_PAGINA = 18

export default function TituloGrid({ titulos, carregando, mensagemVazio = 'Nada encontrado.' }) {
  const [pagina, setPagina] = useState(1)

  useEffect(() => {
    setPagina(1)
  }, [titulos])

  if (carregando) {
    return <p className={styles.message}>Carregando...</p>
  }

  if (!titulos || titulos.length === 0) {
    return (
      <div className={styles.emptyState}>
        <span className={styles.emptyIconWrap}>
          <SearchIcon className={styles.emptyIcon} />
        </span>
        <p className={styles.emptyText}>{mensagemVazio}</p>
      </div>
    )
  }

  const totalPaginas = Math.ceil(titulos.length / ITENS_POR_PAGINA)
  const inicio = (pagina - 1) * ITENS_POR_PAGINA
  const visiveis = titulos.slice(inicio, inicio + ITENS_POR_PAGINA)

  function aoMudarPagina(novaPagina) {
    setPagina(novaPagina)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <div className={styles.grid}>
        {visiveis.map((titulo) => (
          <TituloCard key={`${titulo.tipo}-${titulo.id}`} titulo={titulo} />
        ))}
      </div>
      <Pagination pagina={pagina} totalPaginas={totalPaginas} onMudarPagina={aoMudarPagina} />
    </>
  )
}
