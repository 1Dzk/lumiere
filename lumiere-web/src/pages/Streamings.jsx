import { useEffect, useRef, useState } from 'react'
import * as catalogoApi from '../api/catalogo.js'
import { ApiError } from '../api/client.js'
import ProtectedSection from '../components/ProtectedSection.jsx'
import { TrashIcon, TvIcon } from '../components/icons/Icons.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import pageStyles from './Page.module.css'
import styles from './Streamings.module.css'

export default function Streamings() {
  const { streamingsSeguidos, adicionarStreaming, removerStreaming } = useLibrary()
  const { notificar } = useToast()

  const [provedores, setProvedores] = useState([])
  const [busca, setBusca] = useState('')
  const [selecionado, setSelecionado] = useState(null)
  const [painelAberto, setPainelAberto] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const comboboxRef = useRef(null)

  useEffect(() => {
    catalogoApi
      .provedores()
      .then(setProvedores)
      .catch((erro) => {
        if (erro instanceof ApiError) notificar(erro.message)
      })
    // só precisa carregar a lista de provedores uma vez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    function aoClicarFora(evento) {
      if (comboboxRef.current && !comboboxRef.current.contains(evento.target)) setPainelAberto(false)
    }
    document.addEventListener('mousedown', aoClicarFora)
    return () => document.removeEventListener('mousedown', aoClicarFora)
  }, [])

  const jaSegue = (nome) => streamingsSeguidos.some((s) => s.nomeStreaming.toLowerCase() === nome.toLowerCase())

  const sugestoes = busca.trim()
    ? provedores.filter((p) => p.nome.toLowerCase().includes(busca.trim().toLowerCase())).slice(0, 8)
    : []

  function aoEscolher(provedor) {
    setBusca(provedor.nome)
    setSelecionado(provedor)
    setPainelAberto(false)
  }

  async function aoSubmeter(evento) {
    evento.preventDefault()
    if (!selecionado || jaSegue(selecionado.nome)) return
    setEnviando(true)
    await adicionarStreaming(selecionado.nome)
    setEnviando(false)
    setBusca('')
    setSelecionado(null)
  }

  return (
    <div className={pageStyles.page}>
      <h1 className={styles.title}>Streamings seguidos</h1>
      <p className={styles.subtitle}>Receba um aviso quando um título da sua lista de desejos chegar em um deles.</p>

      <ProtectedSection titulo="seguir um streaming">
        <>
          <div className={styles.card}>
            <p className={styles.cardLabel}>Seguir novo streaming</p>
            <form onSubmit={aoSubmeter} className={styles.form}>
              <div className={styles.combobox} ref={comboboxRef}>
                <div className={styles.inputWrap}>
                  <TvIcon className={styles.inputIcon} />
                  <input
                    type="text"
                    value={busca}
                    onChange={(e) => {
                      setBusca(e.target.value)
                      setSelecionado(null)
                      setPainelAberto(true)
                    }}
                    onFocus={() => setPainelAberto(true)}
                    placeholder="Busque um streaming, ex: Netflix"
                    className={styles.input}
                    autoComplete="off"
                  />
                </div>

                {painelAberto && busca.trim() && (
                  <div className={styles.panel}>
                    {sugestoes.length === 0 ? (
                      <p className={styles.panelEmpty}>Nenhum streaming encontrado.</p>
                    ) : (
                      sugestoes.map((provedor) => (
                        <button
                          key={provedor.nome}
                          type="button"
                          disabled={jaSegue(provedor.nome)}
                          onClick={() => aoEscolher(provedor)}
                          className={styles.panelOption}
                        >
                          {provedor.logoUrl ? (
                            <img src={provedor.logoUrl} alt="" className={styles.panelLogo} />
                          ) : (
                            <span className={styles.panelLogoFallback}>{provedor.nome.slice(0, 1)}</span>
                          )}
                          {provedor.nome}
                          {jaSegue(provedor.nome) && <span className={styles.panelTag}>já segue</span>}
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              <button type="submit" disabled={enviando || !selecionado} className={styles.submitButton}>
                Seguir
              </button>
            </form>
          </div>

          {streamingsSeguidos.length === 0 ? (
            <div className={styles.emptyState}>
              <TvIcon className={styles.emptyIcon} />
              <p className={styles.emptyText}>Você ainda não segue nenhum streaming.</p>
            </div>
          ) : (
            <ul className={styles.list}>
              {streamingsSeguidos.map((s) => (
                <li key={s.id} className={styles.item}>
                  <span className={styles.avatar}>{s.nomeStreaming.slice(0, 1).toUpperCase()}</span>
                  <span className={styles.itemName}>{s.nomeStreaming}</span>
                  <button
                    onClick={() => removerStreaming(s.id)}
                    title="Deixar de seguir"
                    className={styles.removeButton}
                  >
                    <TrashIcon className={styles.removeIcon} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      </ProtectedSection>
    </div>
  )
}
