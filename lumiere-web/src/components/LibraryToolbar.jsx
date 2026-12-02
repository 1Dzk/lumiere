import Dropdown from './Dropdown.jsx'
import { StarIcon } from './icons/Icons.jsx'
import { opcoesOrdenacao } from '../utils/ordenarTitulos.js'
import styles from './LibraryToolbar.module.css'

export default function LibraryToolbar({ icon: Icon, tom, total, mediaNota, generoTop, ordenarPor, onMudarOrdenacao }) {
  if (total === 0) return null

  return (
    <div className={`${styles.toolbar} ${styles[tom]}`}>
      <div className={styles.stats}>
        <span className={`${styles.statCard} ${styles.statHero}`}>
          <Icon className={styles.statIcon} filled />
          <span>
            <strong>{total}</strong> título{total === 1 ? '' : 's'}
          </span>
        </span>

        {mediaNota != null && (
          <span className={styles.statCard}>
            <StarIcon filled className={styles.statIcon} />
            <span>
              <strong>{mediaNota.toFixed(1)}</strong> nota média
            </span>
          </span>
        )}

        {generoTop && (
          <span className={styles.statCard}>
            <strong>{generoTop}</strong>&nbsp;é o gênero mais comum
          </span>
        )}
      </div>

      <Dropdown value={ordenarPor} options={opcoesOrdenacao} onChange={onMudarOrdenacao} />
    </div>
  )
}
