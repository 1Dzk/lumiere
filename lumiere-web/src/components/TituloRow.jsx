import { Link } from 'react-router-dom'
import TituloCard from './TituloCard.jsx'
import styles from './TituloRow.module.css'

export default function TituloRow({ titulo, subtitulo, titulos, carregando, verTudoHref }) {
  if (!carregando && (!titulos || titulos.length === 0)) return null

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.heading}>{titulo}</h2>
          {subtitulo && <p className={styles.subheading}>{subtitulo}</p>}
        </div>
        {verTudoHref && (
          <Link to={verTudoHref} className={styles.verTudo}>
            Ver tudo →
          </Link>
        )}
      </div>

      <div className={styles.row}>
        {carregando
          ? Array.from({ length: 6 }).map((_, indice) => <div key={indice} className={styles.skeleton} />)
          : titulos.map((item) => (
              <div key={`${item.tipo}-${item.id}`} className={styles.item}>
                <TituloCard titulo={item} />
              </div>
            ))}
      </div>
    </section>
  )
}
