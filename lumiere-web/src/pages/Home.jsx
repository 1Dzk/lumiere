import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import * as catalogoApi from '../api/catalogo.js'
import { ApiError } from '../api/client.js'
import TituloGrid from '../components/TituloGrid.jsx'
import TituloRow from '../components/TituloRow.jsx'
import FilterBar from '../components/FilterBar.jsx'
import { useToast } from '../context/ToastContext.jsx'
import styles from './Page.module.css'

const nomesTipo = { FILME: 'filmes', SERIE: 'séries' }

const SECOES_GENERO = [
  { id: 28, nome: 'Ação' },
  { id: 35, nome: 'Comédia' },
  { id: 878, nome: 'Ficção científica' },
  { id: 18, nome: 'Drama' },
]

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const termo = searchParams.get('q')?.trim()
  const tipo = searchParams.get('tipo') ?? ''
  const genero = searchParams.get('genero') ?? ''
  const { notificar } = useToast()

  const [generos, setGeneros] = useState([])
  const temFiltro = Boolean(tipo) || Boolean(genero)
  const modoSecoes = !termo && !temFiltro

  const [titulos, setTitulos] = useState([])
  const [carregando, setCarregando] = useState(true)

  const [emAlta, setEmAlta] = useState([])
  const [secoesGenero, setSecoesGenero] = useState({})
  const [carregandoSecoes, setCarregandoSecoes] = useState(true)

  useEffect(() => {
    catalogoApi
      .generos()
      .then(setGeneros)
      .catch((erro) => {
        if (erro instanceof ApiError) notificar(erro.message)
      })
    // só precisa carregar a lista de gêneros uma vez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (modoSecoes) return
    let cancelado = false
    setCarregando(true)

    const chamada = termo
      ? catalogoApi.buscar(termo)
      : catalogoApi.descobrir({ tipo: tipo || undefined, genero: genero || undefined })

    chamada
      .then((resultado) => {
        if (!cancelado) setTitulos(resultado)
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
  }, [modoSecoes, termo, tipo, genero, notificar])

  useEffect(() => {
    if (!modoSecoes) return
    let cancelado = false
    setCarregandoSecoes(true)

    Promise.all([catalogoApi.emAlta(), ...SECOES_GENERO.map((secao) => catalogoApi.descobrir({ genero: secao.id }))])
      .then(([resultadoEmAlta, ...resultadosPorGenero]) => {
        if (cancelado) return
        setEmAlta(resultadoEmAlta)
        const mapa = {}
        SECOES_GENERO.forEach((secao, indice) => {
          mapa[secao.id] = resultadosPorGenero[indice]
        })
        setSecoesGenero(mapa)
      })
      .catch((erro) => {
        if (!cancelado && erro instanceof ApiError) notificar(erro.message)
      })
      .finally(() => {
        if (!cancelado) setCarregandoSecoes(false)
      })

    return () => {
      cancelado = true
    }
  }, [modoSecoes, notificar])

  function aoMudarTipo(novoTipo) {
    const proximos = new URLSearchParams(searchParams)
    if (novoTipo) proximos.set('tipo', novoTipo)
    else proximos.delete('tipo')
    setSearchParams(proximos)
  }

  function aoMudarGenero(novoGenero) {
    const proximos = new URLSearchParams(searchParams)
    if (novoGenero) proximos.set('genero', novoGenero)
    else proximos.delete('genero')
    setSearchParams(proximos)
  }

  const nomeGenero = generos.find((g) => String(g.id) === genero)?.nome
  const seriesEmAlta = emAlta.filter((item) => item.tipo === 'SERIE')

  function titulo() {
    if (termo) return `Resultados para "${termo}"`
    if (temFiltro) return nomeGenero ?? (tipo ? `Catálogo de ${nomesTipo[tipo]}` : 'Catálogo')
    return 'Catálogo'
  }

  function subtitulo() {
    if (carregando && !modoSecoes) return 'Carregando...'
    if (termo) return `${titulos.length} título${titulos.length === 1 ? '' : 's'} encontrado${titulos.length === 1 ? '' : 's'}`
    if (temFiltro) return 'Ordenado por popularidade'
    return 'Monte sua sessão: em alta, por gênero, ou use o filtro pra ir direto ao ponto'
  }

  return (
    <div>
      <h1 className={styles.title}>{titulo()}</h1>
      <p className={styles.subtitle}>{subtitulo()}</p>

      {!termo && (
        <FilterBar
          generos={generos}
          tipo={tipo}
          genero={genero}
          onChangeTipo={aoMudarTipo}
          onChangeGenero={aoMudarGenero}
        />
      )}

      {modoSecoes ? (
        <>
          <TituloRow titulo="Em alta" titulos={emAlta.slice(0, 14)} carregando={carregandoSecoes} />
          <TituloRow
            titulo="Séries em alta"
            titulos={seriesEmAlta.slice(0, 14)}
            carregando={carregandoSecoes}
            verTudoHref="/?tipo=SERIE"
          />
          {SECOES_GENERO.map((secao) => (
            <TituloRow
              key={secao.id}
              titulo={secao.nome}
              titulos={secoesGenero[secao.id]}
              carregando={carregandoSecoes}
              verTudoHref={`/?genero=${secao.id}`}
            />
          ))}
        </>
      ) : (
        <TituloGrid
          titulos={titulos}
          carregando={carregando}
          mensagemVazio={termo ? 'Nenhum título encontrado.' : 'Nada encontrado com esse filtro.'}
        />
      )}
    </div>
  )
}
