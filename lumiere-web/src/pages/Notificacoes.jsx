import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import * as notificacoesApi from '../api/notificacoes.js'
import * as catalogoApi from '../api/catalogo.js'
import { ApiError } from '../api/client.js'
import ProtectedSection from '../components/ProtectedSection.jsx'
import { tipoParaUrl } from '../components/TituloCard.jsx'
import { BellIcon } from '../components/icons/Icons.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import pageStyles from './Page.module.css'
import styles from './Notificacoes.module.css'

function NotificacoesLista() {
  const { usuario } = useAuth()
  const { notificar } = useToast()
  const [itens, setItens] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    let cancelado = false
    setCarregando(true)

    notificacoesApi
      .listarEnviadas()
      .then(async (todas) => {
        const minhas = todas.filter((n) => n.usuarioId === usuario.id)
        const idsUnicos = [...new Set(minhas.map((n) => `${n.tipo}-${n.tituloId}`))]
        const detalhesPorChave = new Map(
          await Promise.all(
            idsUnicos.map(async (chave) => {
              const [tipo, tituloId] = chave.split('-')
              const detalhe = await catalogoApi.detalhe(tipo, tituloId).catch(() => null)
              return [chave, detalhe]
            }),
          ),
        )
        if (!cancelado) {
          setItens(
            minhas.map((n) => ({
              ...n,
              detalhe: detalhesPorChave.get(`${n.tipo}-${n.tituloId}`),
            })),
          )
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
  }, [usuario.id, notificar])

  if (carregando) {
    return <p className={styles.hint}>Carregando...</p>
  }

  if (itens.length === 0) {
    return (
      <div className={styles.emptyState}>
        <BellIcon className={styles.emptyIcon} />
        <p className={styles.emptyText}>
          Nenhum aviso ainda — assim que um título da sua lista de desejos chegar em um streaming, aparece aqui.
        </p>
      </div>
    )
  }

  return (
    <ul className={styles.list}>
      {itens.map((item) => (
        <li key={item.id} className={styles.item}>
          <span className={styles.itemIconWrap}>
            <BellIcon filled className={styles.itemIcon} />
          </span>
          <div className={styles.itemBody}>
            {item.detalhe ? (
              <Link to={`/titulo/${tipoParaUrl(item.detalhe.tipo)}/${item.detalhe.id}`} className={styles.link}>
                {item.detalhe.titulo}
              </Link>
            ) : (
              <span className={styles.tituloFallback}>Título #{item.tituloId}</span>
            )}
            <p className={styles.data}>Ficou disponível em {new Date(item.enviadaEm).toLocaleString('pt-BR')}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function Notificacoes() {
  return (
    <div className={pageStyles.page}>
      <h1 className={styles.title}>Notificações</h1>
      <p className={styles.subtitle}>Histórico de avisos enviados para você.</p>
      <ProtectedSection titulo="ver seus avisos">
        <NotificacoesLista />
      </ProtectedSection>
    </div>
  )
}
