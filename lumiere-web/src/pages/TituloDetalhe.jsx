import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import * as catalogoApi from '../api/catalogo.js'
import { ApiError } from '../api/client.js'
import StreamingBadge from '../components/StreamingBadge.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { useModal } from '../context/ModalContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { BellIcon, HeartIcon } from '../components/icons/Icons.jsx'
import styles from './TituloDetalhe.module.css'

const tipoDaUrl = (tipo) => (tipo === 'serie' ? 'SERIE' : 'FILME')

const ORDEM_ACESSO = ['ASSINATURA', 'GRATIS', 'ALUGUEL', 'COMPRA']
const rotuloGrupoAcesso = {
  ASSINATURA: 'Incluído na assinatura',
  GRATIS: 'Grátis',
  ALUGUEL: 'Alugar',
  COMPRA: 'Comprar',
}

function agruparPorTipoAcesso(provedores) {
  const grupos = new Map()
  for (const provedor of provedores) {
    if (!grupos.has(provedor.tipoAcesso)) grupos.set(provedor.tipoAcesso, [])
    grupos.get(provedor.tipoAcesso).push(provedor)
  }
  return ORDEM_ACESSO.filter((tipo) => grupos.has(tipo)).map((tipo) => [tipo, grupos.get(tipo)])
}

function GrupoStreamings({ provedores, link, styles }) {
  return (
    <div className={styles.accessGroups}>
      {agruparPorTipoAcesso(provedores).map(([tipoAcesso, lista]) => (
        <div key={tipoAcesso}>
          <p className={styles.accessLabel}>{rotuloGrupoAcesso[tipoAcesso] ?? tipoAcesso}</p>
          <div className={styles.badgeRow}>
            {lista.map((provedor) => (
              <StreamingBadge key={provedor.nome} provedor={provedor} mostrarTipo={false} href={link} />
            ))}
          </div>
        </div>
      ))}
      {link && <p className={styles.linkHint}>Clique em um streaming pra ver as opções na TMDB.</p>}
    </div>
  )
}

export default function TituloDetalhe() {
  const { tipo: tipoUrl, id } = useParams()
  const tipo = tipoDaUrl(tipoUrl)
  const { notificar } = useToast()
  const { logado } = useAuth()
  const { isFavorito, isDesejo, toggleFavorito, toggleDesejo } = useLibrary()
  const { abrirAuthModal } = useModal()

  const [detalhe, setDetalhe] = useState(null)
  const [disponibilidade, setDisponibilidade] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    let cancelado = false
    setCarregando(true)
    setDetalhe(null)
    setDisponibilidade(null)

    Promise.all([catalogoApi.detalhe(tipo, id), catalogoApi.streamings(tipo, id)])
      .then(([d, s]) => {
        if (!cancelado) {
          setDetalhe(d)
          setDisponibilidade(s)
        }
      })
      .catch((erro) => {
        if (!cancelado && erro instanceof ApiError) notificar(erro.message)
      })
      .finally(() => {
        if (!cancelado) setCarregando(false)
      })

    return () => {
      cancelado = true
    }
  }, [tipo, id, notificar])

  if (carregando) {
    return <p className={styles.message}>Carregando...</p>
  }

  if (!detalhe) {
    return <p className={styles.message}>Título não encontrado.</p>
  }

  function aoClicarAcao(acao) {
    if (!logado) {
      abrirAuthModal()
      return
    }
    acao({ id: detalhe.id, tipo: detalhe.tipo })
  }

  const duracao = detalhe.duracaoMinutos
    ? `${detalhe.duracaoMinutos} min`
    : detalhe.numeroTemporadas
      ? `${detalhe.numeroTemporadas} temporada${detalhe.numeroTemporadas > 1 ? 's' : ''}`
      : null

  return (
    <div>
      {detalhe.backdropUrl && (
        <div className={styles.backdrop}>
          <img src={detalhe.backdropUrl} alt="" className={styles.backdropImg} />
        </div>
      )}

      <div className={styles.content}>
        {detalhe.posterUrl && <img src={detalhe.posterUrl} alt={detalhe.titulo} className={styles.poster} />}

        <div className={styles.body}>
          <h1 className={styles.heading}>{detalhe.titulo}</h1>
          {detalhe.tituloOriginal && detalhe.tituloOriginal !== detalhe.titulo && (
            <p className={styles.originalTitle}>Título original: {detalhe.tituloOriginal}</p>
          )}

          <div className={styles.meta}>
            {detalhe.dataLancamento && <span>{detalhe.dataLancamento.slice(0, 4)}</span>}
            {duracao && <span>· {duracao}</span>}
            {detalhe.notaMedia != null && <span>· ⭐ {detalhe.notaMedia.toFixed(1)}</span>}
          </div>

          {detalhe.generos?.length > 0 && (
            <div className={styles.genres}>
              {detalhe.generos.map((genero) => (
                <span key={genero} className={styles.genreTag}>
                  {genero}
                </span>
              ))}
            </div>
          )}

          <div className={styles.actionsRow}>
            <button
              onClick={() => aoClicarAcao(toggleFavorito)}
              className={`${styles.actionButton} ${isFavorito(detalhe.id) ? styles.actionButtonActive : ''}`}
            >
              <HeartIcon filled={isFavorito(detalhe.id)} className={styles.actionButtonIcon} />
              {isFavorito(detalhe.id) ? 'Favoritado' : 'Favoritar'}
            </button>
            <button
              onClick={() => aoClicarAcao(toggleDesejo)}
              className={`${styles.actionButton} ${isDesejo(detalhe.id) ? styles.actionButtonActive : ''}`}
            >
              <BellIcon filled={isDesejo(detalhe.id)} className={styles.actionButtonIcon} />
              {isDesejo(detalhe.id) ? 'Avisando' : 'Avisar quando chegar'}
            </button>
          </div>

          <p className={styles.synopsis}>{detalhe.sinopse}</p>

          <section className={styles.streamingSection}>
            <h2 className={styles.sectionTitle}>Onde assistir</h2>
            {disponibilidade?.disponivelNaRegiaoSolicitada ? (
              <GrupoStreamings
                provedores={disponibilidade.streamingsNaRegiao}
                link={disponibilidade.linkAssistir}
                styles={styles}
              />
            ) : disponibilidade?.outrasRegioes?.length > 0 ? (
              <div className={styles.regionGroups}>
                <p className={styles.note}>Ainda não chegou no Brasil, mas está disponível em:</p>
                {disponibilidade.outrasRegioes.map((regiao) => (
                  <div key={regiao.regiao}>
                    <p className={styles.regionLabel}>{regiao.regiao}</p>
                    <GrupoStreamings provedores={regiao.streamings} link={regiao.link} styles={styles} />
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.note}>Não encontramos esse título em nenhum streaming.</p>
            )}
          </section>

          <Link to="/" className={styles.backLink}>
            ← Voltar ao catálogo
          </Link>
        </div>
      </div>
    </div>
  )
}
