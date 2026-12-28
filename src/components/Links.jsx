// Os três padrões de link do site. Ver DESIGN.md › Botões e links.
import { Link } from './Link'

// Leva para dentro do site (Link) ou para fora / arquivo (<a>).
function Ancora({ to, ...props }) {
  const interno = to.startsWith('/') && !to.includes('.')
  return interno ? <Link to={to} {...props} /> : <a href={to} {...props} />
}

// Link de navegação: menu do cabeçalho.
export function NavLink({ to, children }) {
  return (
    <Ancora to={to} className="text-nav font-medium text-text-muted transition-colors hover:text-text">
      {children}
    </Ancora>
  )
}

// Seta que anda 4px quando o link (ou o cartão, com a classe "group") recebe o hover.
export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="shrink-0 transition-transform group-hover:translate-x-1">
      <path d="M13.333 8H2.667M10 11.333 13.333 8 10 4.667" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Link com seta: ir para outra página. Com as="span" vira só o visual,
// para usar dentro de um cartão que já é o link.
export function ArrowLink({ to, children, as }) {
  const cls = 'group inline-flex items-center gap-2.5 text-small text-text-muted transition-colors hover:text-text group-hover:text-text'
  const conteudo = <>{children} <Arrow /></>
  if (as === 'span') return <span className={cls}>{conteudo}</span>
  return <Ancora to={to} className={cls}>{conteudo}</Ancora>
}

// Link de texto: solto ou dentro de um parágrafo. Herda a cor e o tamanho do
// texto em volta; o sublinhado fino é o que diz "isto é link".
export function TextLink({ to, children, download, className = '' }) {
  return (
    <Ancora
      to={to}
      download={download}
      className={`underline decoration-border decoration-1 underline-offset-4 transition-colors hover:decoration-text ${className}`}
    >
      {children}
    </Ancora>
  )
}
