import { useState } from 'react'
import { Link } from './Link'
import { NavLink, TextLink } from './Links'
import { Button, IconCopy, IconCheck } from './Button'
import { site } from '../content'

// Texto com **destaque** e [links](url), no padrão do Figma:
// destaque em Geist Medium com a cor de texto principal.
export function Rich({ s }) {
  const parts = s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return parts.map((p, i) => {
    if (p.startsWith('**')) return <strong key={i} className="font-medium text-text">{p.slice(2, -2)}</strong>
    const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) return <TextLink key={i} to={link[2]} className="text-text">{link[1]}</TextLink>
    return p
  })
}

export function Label({ children, as: Tag = 'p', className = '' }) {
  return <Tag className={`text-label font-medium uppercase tracking-[0.06em] text-text-muted ${className}`}>{children}</Tag>
}

export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-page px-6 ${className}`}>{children}</div>
}

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link to="/" className="font-serif text-[14px] font-medium text-text">{site.nome}</Link>
        <nav className="flex items-center gap-6 sm:gap-10">
          <NavLink to="/#projetos">Projetos</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
          <NavLink to="#contato">Contato</NavLink>
        </nav>
      </Container>
    </header>
  )
}

// Copia o e-mail: o link mailto falha no computador de quem usa e-mail no navegador.
function CopiarEmail() {
  const [copiado, setCopiado] = useState(false)
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }
  return (
    <Button onClick={copiar} icon={copiado ? <IconCheck /> : <IconCopy />}>
      <span aria-live="polite">{copiado ? 'Copiado' : 'Copiar'}</span>
    </Button>
  )
}

export function Footer() {
  return (
    <footer id="contato" className="mt-24 border-t border-border">
      <Container className="py-14">
        <div className="flex max-w-column flex-col gap-3">
          <h2 className="font-serif text-heading text-text">Vamos conversar?</h2>
          <p className="text-body text-text-muted">{site.disponibilidade}</p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <TextLink to={`mailto:${site.email}`} className="text-body font-medium text-text">{site.email}</TextLink>
            <CopiarEmail />
          </div>
          <div className="flex gap-6 text-small text-text-muted">
            <TextLink to={site.linkedin}>LinkedIn</TextLink>
            <TextLink to={site.cv} download>Baixar CV (PDF)</TextLink>
          </div>
        </div>
        <p className="mt-12 border-t border-border pt-6 text-nav text-text-muted">
          Desenhado no Figma e construído com <TextLink to="https://claude.ai/code">Claude Code</TextLink>.
        </p>
      </Container>
    </footer>
  )
}
