import { useEffect, useState } from 'react'
import * as catalogoApi from '../api/catalogo.js'
import { ApiError } from '../api/client.js'
import { useToast } from '../context/ToastContext.jsx'

/** Busca o detalhe completo (nota, gêneros) de cada item de uma lista de favoritos/desejos,
 * preservando `criadoEm` pra permitir ordenar por data de adição. */
export function useTitulosDetalhados(itens) {
  const { notificar } = useToast()
  const [titulos, setTitulos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    let cancelado = false
    setCarregando(true)

    Promise.all(
      itens.map((item) =>
        catalogoApi.detalhe(item.tipo, item.tituloId).then((detalhe) => ({ ...detalhe, criadoEm: item.criadoEm })),
      ),
    )
      .then((detalhes) => {
        if (!cancelado) setTitulos(detalhes)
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
  }, [itens, notificar])

  return { titulos, carregando }
}
