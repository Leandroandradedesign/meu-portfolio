import { useEffect } from 'react'
import { Link } from '../components/Link'
import { home, cases } from '../content'
import { Container } from '../components/ui'
import { ArrowLink } from '../components/Links'

function CaseCard({ c }) {
  const to = `/${c.slug}`
  return (
    <Link to={to} className="group flex flex-col gap-2 rounded-card bg-surface p-4 transition-shadow hover:shadow-[0_0_0_1px_var(--color-border)] md:flex-row md:items-center">
      <div className="overflow-hidden rounded-lg bg-surface-subtle md:w-[538px] md:shrink-0">
        <img src={c.card.img} alt={c.card.alt} width="1344" height="756" loading="lazy" className="aspect-[16/9] w-full object-cover" />
      </div>
      <div className="flex flex-col gap-4 p-2 md:p-6">
        <p className="text-small font-medium text-text-muted">{c.card.meta}</p>
        <h2 className="font-serif text-[22px]/[30px] text-text md:text-card">{c.card.titulo}</h2>
        <p className="text-body text-text-muted">{c.card.frase}</p>
        <ArrowLink as="span">Ver estudo de caso</ArrowLink>
      </div>
    </Link>
  )
}

export default function Home() {
  useEffect(() => { document.title = 'Leandro Andrade — Product Designer' }, [])
  return (
    <Container className="pt-12 md:pt-12">
      <section className="max-w-column">
        <h1 className="font-serif text-[28px]/[38px] text-text md:text-display">{home.titulo}</h1>
        <div className="mt-4 flex flex-col gap-3">
          {home.paragrafos.map((p) => <p key={p} className="text-body text-text-muted">{p}</p>)}
        </div>
      </section>

      <section id="projetos" className="mt-18">
        <div className="mb-8 flex items-center gap-2.5">
          <h2 className="shrink-0 text-small text-text-muted">Projetos selecionados</h2>
          <span className="h-px flex-1 bg-border" aria-hidden />
        </div>
        <div className="flex flex-col gap-8">
          {cases.map((c) => <CaseCard key={c.slug} c={c} />)}
        </div>
      </section>
    </Container>
  )
}
