import styles from './StreamingBadge.module.css'

const rotuloAcesso = {
  ASSINATURA: 'Assinatura',
  ALUGUEL: 'Aluguel',
  COMPRA: 'Compra',
  GRATIS: 'Grátis',
}

export default function StreamingBadge({ provedor, mostrarTipo = true, href }) {
  const Tag = href ? 'a' : 'div'
  const propsLink = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <Tag
      className={`${styles.badge} ${href ? styles.badgeClicavel : ''}`}
      title={href ? `Ver ${provedor.nome} na TMDB` : provedor.nome}
      {...propsLink}
    >
      {provedor.logoUrl ? (
        <img src={provedor.logoUrl} alt={provedor.nome} className={styles.logo} />
      ) : (
        <div className={styles.logoFallback}>{provedor.nome.slice(0, 1)}</div>
      )}
      <div className={styles.info}>
        <span className={styles.nome}>{provedor.nome}</span>
        {mostrarTipo && (
          <span className={styles.acesso}>{rotuloAcesso[provedor.tipoAcesso] ?? provedor.tipoAcesso}</span>
        )}
      </div>
    </Tag>
  )
}
