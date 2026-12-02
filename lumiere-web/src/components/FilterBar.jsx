import Dropdown from './Dropdown.jsx'
import { FilterIcon } from './icons/Icons.jsx'
import styles from './FilterBar.module.css'

const opcoesTipo = [
  { value: '', label: 'Filmes e séries' },
  { value: 'FILME', label: 'Só filmes' },
  { value: 'SERIE', label: 'Só séries' },
]

export default function FilterBar({ generos, tipo, genero, onChangeTipo, onChangeGenero }) {
  const temFiltro = Boolean(tipo) || Boolean(genero)

  const opcoesGenero = [
    { value: '', label: 'Todos os gêneros' },
    ...generos.map((g) => ({ value: String(g.id), label: g.nome })),
  ]

  return (
    <div className={styles.bar}>
      <span className={styles.label}>
        <FilterIcon className={styles.labelIcon} />
        Filtrar
      </span>

      <Dropdown value={tipo} options={opcoesTipo} onChange={onChangeTipo} />
      <Dropdown value={genero} options={opcoesGenero} onChange={onChangeGenero} />

      {temFiltro && (
        <button
          onClick={() => {
            onChangeTipo('')
            onChangeGenero('')
          }}
          className={styles.clearButton}
        >
          Limpar filtros
        </button>
      )}
    </div>
  )
}
