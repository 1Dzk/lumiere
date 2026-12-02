import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import * as notificacoesApi from '../api/notificacoes.js'
import * as catalogoApi from '../api/catalogo.js'
import { ApiError } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { tipoParaUrl } from './TituloCard.jsx'
import { BellIcon } from './icons/Icons.jsx'
import styles from './NotificationBell.module.css'

const VISTO_ATE_KEY = 'lumiere.notificacoes.vistoAte'
const LIMITE_PAINEL = 6

function minhasNotificacoes(todas, usuarioId) {
  return todas
    .filter((n) => n.usuarioId === usuarioId)
    .sort((a, b) => new Date(b.enviadaEm) - new Date(a.enviadaEm))
}

export default function NotificationBell() {
  const { logado, usuario } = useAuth()
  const { notificar } = useToast()
  const [aberto, setAberto] = useState(false)
  const [itens, setItens] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [naoVistas, setNaoVistas] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    if (!logado) {
      setItens([])
      setNaoVistas(0)
      return
    }

    let cancelado = false
    notificacoesApi
      .listarEnviadas()
      .then((todas) => {
        if (cancelado) return
        const minhas = minhasNotificacoes(todas, usuario.id)
        const vistoAte = localStorage.getItem(VISTO_ATE_KEY)
        const naoLidas = vistoAte ? minhas.filter((n) => new Date(n.enviadaEm) > new Date(vistoAte)) : minhas
        setNaoVistas(naoLidas.length)
      })
      .catch((erro) => {
        if (!cancelado && erro instanceof ApiError) notificar(erro.message)
      })

    return () => {
      cancelado = true
    }
  }, [logado, usuario?.id, notificar])

  useEffect(() => {
    function aoClicarFora(evento) {
      if (ref.current && !ref.current.contains(evento.target)) setAberto(false)
    }
    document.addEventListener('mousedown', aoClicarFora)
    return () => document.removeEventListener('mousedown', aoClicarFora)
  }, [])

  function aoAlternarPainel() {
    const abrindo = !aberto
    setAberto(abrindo)
    if (!abrindo) return

    localStorage.setItem(VISTO_ATE_KEY, new Date().toISOString())
    setNaoVistas(0)
    setCarregando(true)

    notificacoesApi
      .listarEnviadas()
      .then(async (todas) => {
        const minhas = minhasNotificacoes(todas, usuario.id).slice(0, LIMITE_PAINEL)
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
        setItens(minhas.map((n) => ({ ...n, detalhe: detalhesPorChave.get(`${n.tipo}-${n.tituloId}`) })))
      })
      .catch((erro) => {
        if (erro instanceof ApiError) notificar(erro.message)
      })
      .finally(() => setCarregando(false))
  }

  if (!logado) return null

  return (
    <div className={styles.wrap} ref={ref}>
      <button
        onClick={aoAlternarPainel}
        className={styles.trigger}
        aria-label="Notificações"
        aria-expanded={aberto}
      >
        <BellIcon className={styles.icon} />
        {naoVistas > 0 && <span className={styles.badge}>{naoVistas > 9 ? '9+' : naoVistas}</span>}
      </button>

      {aberto && (
        <div className={styles.panel}>
          <p className={styles.panelTitle}>Notificações</p>

          {carregando ? (
            <p className={styles.panelEmpty}>Carregando...</p>
          ) : itens.length === 0 ? (
            <p className={styles.panelEmpty}>
              Nenhum aviso ainda — você recebe um aqui quando um título da sua lista de desejos chega em um streaming
              que você segue.
            </p>
          ) : (
            <ul className={styles.list}>
              {itens.map((item) => (
                <li key={item.id}>
                  {item.detalhe ? (
                    <Link
                      to={`/titulo/${tipoParaUrl(item.detalhe.tipo)}/${item.detalhe.id}`}
                      onClick={() => setAberto(false)}
                      className={styles.itemLink}
                    >
                      {item.detalhe.posterUrl ? (
                        <img src={item.detalhe.posterUrl} alt="" className={styles.itemPoster} />
                      ) : (
                        <span className={styles.itemPoster} />
                      )}
                      <span className={styles.itemBody}>
                        <span className={styles.itemTitle}>{item.detalhe.titulo}</span>
                        <span className={styles.itemDate}>
                          {new Date(item.enviadaEm).toLocaleDateString('pt-BR')}
                        </span>
                      </span>
                    </Link>
                  ) : (
                    <span className={styles.itemFallback}>Título #{item.tituloId}</span>
                  )}
                </li>
              ))}
            </ul>
          )}

          <Link to="/notificacoes" onClick={() => setAberto(false)} className={styles.seeAll}>
            Ver todas
          </Link>
        </div>
      )}
    </div>
  )
}
