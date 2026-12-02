import { useEffect, useRef, useState } from 'react'
import { ChevronDownIcon } from './icons/Icons.jsx'
import styles from './Dropdown.module.css'

export default function Dropdown({ value, options, onChange, placeholder = 'Selecionar' }) {
  const [aberto, setAberto] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function aoClicarFora(evento) {
      if (ref.current && !ref.current.contains(evento.target)) setAberto(false)
    }
    function aoPressionarTecla(evento) {
      if (evento.key === 'Escape') setAberto(false)
    }
    document.addEventListener('mousedown', aoClicarFora)
    document.addEventListener('keydown', aoPressionarTecla)
    return () => {
      document.removeEventListener('mousedown', aoClicarFora)
      document.removeEventListener('keydown', aoPressionarTecla)
    }
  }, [])

  const selecionado = options.find((o) => o.value === value)

  return (
    <div className={styles.wrap} ref={ref}>
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        className={`${styles.trigger} ${aberto ? styles.triggerOpen : ''}`}
      >
        {selecionado?.label ?? placeholder}
        <ChevronDownIcon className={`${styles.triggerChevron} ${aberto ? styles.triggerChevronOpen : ''}`} />
      </button>

      {aberto && (
        <div className={styles.panel}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value)
                setAberto(false)
              }}
              className={`${styles.option} ${option.value === value ? styles.optionActive : ''}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
