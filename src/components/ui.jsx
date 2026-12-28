import { Link } from './Link'
import { site } from '../content'

// Texto com **destaque** e [links](url), no padrão do Figma:
// destaque em Geist Medium com a cor de texto principal.
export function Rich({ s }) {
  const parts = s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return parts.map((p, i) => {
    if (p.startsWith('**')) return <strong key={i} className="font-medium text-text">{p.slice(2, -2)}</strong>
    const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) return <a key={i} href={link[2]} className="text-text underline underline-offset-4">{link[1]}</a>
    return p
  })
}

export function Label({ children, as: Tag = 'p', className = '' }) {
  return <Tag className={`text-label font-medium uppercase tracking-[0.06em] text-text-muted ${className}`}>{children}</Tag>
}

export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-page px-6 ${className}`}>{children}</div>
}

const navLink = 'text-nav font-medium text-text-muted transition-colors hover:text-text'

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link to="/" className="font-serif text-[14px] font-medium text-text">{site.nome}</Link>
        <nav className="flex items-center gap-5 sm:gap-10">
          <Link to="/#projetos" className={navLink}>Projetos</Link>
          <Link to="/sobre" className={navLink}>Sobre</Link>
          <a href={site.cv} download className={navLink}>Baixar CV</a>
          <a
            href={`mailto:${site.email}`}
            className="hidden items-center gap-2 rounded-pill border border-border bg-surface px-3 py-1 text-label font-medium text-text transition-colors hover:border-text-muted sm:inline-flex"
          >
            <span className="size-1.5 rounded-full bg-success" aria-hidden />
            Aberto a oportunidades
          </a>
        </nav>
      </Container>
    </header>
  )
}

export function Footer() {
  const a = 'underline underline-offset-4 hover:text-text'
  return (
    <footer className="mt-24 border-t border-border">
      <Container className="flex flex-col gap-3 py-7 text-nav text-text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          Construído com <a className={a} href="https://react.dev">React</a>,{' '}
          <a className={a} href="https://vite.dev">Vite</a> e{' '}
          <a className={a} href="https://claude.ai/code">Claude Code</a>.
        </p>
        <div className="flex gap-10">
          <a className="hover:text-text" href={site.linkedin}>LinkedIn</a>
          <a className="hover:text-text" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </Container>
    </footer>
  )
}

export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1">
      <path d="M13.333 8H2.667M10 11.333 13.333 8 10 4.667" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
