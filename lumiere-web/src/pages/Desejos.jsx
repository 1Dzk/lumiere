import { useMemo, useState } from 'react'
import LibraryToolbar from '../components/LibraryToolbar.jsx'
import ProtectedSection from '../components/ProtectedSection.jsx'
import TituloGrid from '../components/TituloGrid.jsx'
import { StarIcon } from '../components/icons/Icons.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { useTitulosDetalhados } from '../hooks/useTitulosDetalhados.js'
import { ordenarTitulos } from '../utils/ordenarTitulos.js'
import styles from './Page.module.css'

function DesejosLista() {
  const { desejos } = useLibrary()
  const { titulos, carregando } = useTitulosDetalhados(desejos)
  const [ordenarPor, setOrdenarPor] = useState('recente')

  const { mediaNota, generoTop } = useMemo(() => {
    const comNota = titulos.filter((t) => t.notaMedia != null)
    const media = comNota.length ? comNota.reduce((soma, t) => soma + t.notaMedia, 0) / comNota.length : null

    const contagem = {}
    titulos.forEach((t) => (t.generos ?? []).forEach((g) => (contagem[g] = (contagem[g] ?? 0) + 1)))
    const top = Object.entries(contagem).sort((a, b) => b[1] - a[1])[0]?.[0]

    return { mediaNota: media, generoTop: top }
  }, [titulos])

  const ordenados = useMemo(() => ordenarTitulos(titulos, ordenarPor), [titulos, ordenarPor])

  return (
    <>
      <LibraryToolbar
        icon={StarIcon}
        tom="desejos"
        total={titulos.length}
        mediaNota={mediaNota}
        generoTop={generoTop}
        ordenarPor={ordenarPor}
        onMudarOrdenacao={setOrdenarPor}
      />
      <TituloGrid
        titulos={ordenados}
        carregando={carregando}
        mensagemVazio="Você ainda não adicionou nada à lista de desejos."
      />
    </>
  )
}

export default function Desejos() {
  return (
    <div>
      <h1 className={styles.title}>Desejos</h1>
      <p className={styles.subtitle}>Avisamos você assim que um destes títulos chegar em um streaming.</p>
      <ProtectedSection titulo="ver sua lista de desejos">
        <DesejosLista />
      </ProtectedSection>
    </div>
  )
}
