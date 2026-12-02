import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { useModal } from '../context/ModalContext.jsx'
import { BellIcon, HeartIcon, StarIcon } from './icons/Icons.jsx'
import styles from './TituloCard.module.css'

export const tipoParaUrl = (tipo) => (tipo === 'SERIE' ? 'serie' : 'filme')
const rotuloTipo = { SERIE: 'Série', FILME: 'Filme' }

export default function TituloCard({ titulo }) {
  const { logado } = useAuth()
  const { isFavorito, isDesejo, toggleFavorito, toggleDesejo } = useLibrary()
  const { abrirAuthModal } = useModal()

  const ano = titulo.dataLancamento?.slice(0, 4)
  const nota = titulo.notaMedia ? titulo.notaMedia.toFixed(1) : null
  const generos = titulo.generos?.slice(0, 2).join(', ')

  function aoClicarAcao(evento, acao) {
    evento.preventDefault()
    evento.stopPropagation()
    if (!logado) {
      abrirAuthModal()
      return
    }
    acao(titulo)
  }

  return (
    <Link to={`/titulo/${tipoParaUrl(titulo.tipo)}/${titulo.id}`} className={styles.card}>
      <div className={styles.posterWrap}>
        {titulo.posterUrl ? (
          <img src={titulo.posterUrl} alt={titulo.titulo} loading="lazy" className={styles.poster} />
        ) : (
          <div className={styles.posterFallback}>{titulo.titulo}</div>
        )}

        <span className={styles.typeBadge}>{rotuloTipo[titulo.tipo]}</span>

        <div className={styles.actions}>
          <button
            onClick={(e) => aoClicarAcao(e, toggleFavorito)}
            title="Favoritar"
            className={`${styles.actionButton} ${isFavorito(titulo.id) ? styles.actionActive : ''}`}
          >
            <HeartIcon filled={isFavorito(titulo.id)} className={styles.actionIcon} />
          </button>
          <button
            onClick={(e) => aoClicarAcao(e, toggleDesejo)}
            title="Avisar quando chegar em um streaming"
            className={`${styles.actionButton} ${isDesejo(titulo.id) ? styles.actionActive : ''}`}
          >
            <BellIcon filled={isDesejo(titulo.id)} className={styles.actionIcon} />
          </button>
        </div>

        <div className={styles.scrim} />

        <div className={styles.info}>
          <h3 className={styles.titleText}>{titulo.titulo}</h3>
          <div className={styles.metaRow}>
            {nota && (
              <span className={styles.rating}>
                <StarIcon filled className={styles.ratingIcon} />
                {nota}
              </span>
            )}
            {nota && (ano || generos) && <span className={styles.dot}>·</span>}
            {ano && <span>{ano}</span>}
            {ano && generos && <span className={styles.dot}>·</span>}
            {generos && <span className={styles.genres}>{generos}</span>}
          </div>
        </div>
      </div>
    </Link>
  )
}
