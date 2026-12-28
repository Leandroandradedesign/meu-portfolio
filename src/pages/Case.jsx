import { useEffect, useState } from 'react'
import { Link } from '../components/Link'
import { cases } from '../content'
import { Container, Label, Rich } from '../components/ui'
import { Arrow } from '../components/Links'
import mapaSol from '../assets/mapa-sol.svg?raw'

// O SVG do mapa vem com largura fixa; tirar width/height deixa ele fluido.
const mapa = mapaSol.replace(/\swidth="1000" height="690"/, '')

function Figure({ b }) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-card bg-surface-subtle">
        <img
          src={b.src} alt={b.alt} width={b.w} height={b.h} loading="lazy"
          className={b.fit ? 'mx-auto aspect-[700/420] h-auto w-full object-contain p-6' : 'h-auto w-full'}
        />
      </div>
      {b.caption && <figcaption className="text-caption text-text-muted">{b.caption}</figcaption>}
    </figure>
  )
}

function Bloco({ b }) {
  switch (b.t) {
    case 'p':
      return <p className="text-body text-text-muted"><Rich s={b.s} /></p>
    case 'sub':
      return <h4 className="mt-2 text-[15px] font-medium leading-6 text-text">{b.s}</h4>
    case 'note':
      return <p className="text-caption text-text-muted">{b.s}</p>
    case 'list': {
      const Tag = b.ordered ? 'ol' : 'ul'
      return (
        <Tag className={`flex flex-col gap-2 pl-5 text-body text-text-muted ${b.ordered ? 'list-decimal' : 'list-disc'} marker:text-text-muted`}>
          {b.items.map((it) => <li key={it} className="pl-1"><Rich s={it} /></li>)}
        </Tag>
      )
    }
    case 'quote':
      return (
        <blockquote className="flex flex-col gap-2 border-l-2 border-text py-1 pl-5">
          <p className="font-serif text-[18px]/[30px] text-text md:text-quote">{b.s}</p>
          {b.cite && <cite className="text-caption not-italic text-text-muted">{b.cite}</cite>}
        </blockquote>
      )
    case 'img':
      return <Figure b={b} />
    case 'map':
      return (
        <figure className="overflow-x-auto rounded-card bg-surface-subtle p-6 md:p-8">
          <div className="mapa min-w-[600px]" role="img" aria-label="Mapa de comportamento da Sol: identificação, escuta da intenção, qualificação e handoff" dangerouslySetInnerHTML={{ __html: mapa }} />
        </figure>
      )
    case 'compare':
      return (
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
          {b.cols.map((col) => (
            <div key={col.titulo}>
              <p className="pb-2 text-caption font-medium text-text">{col.titulo}</p>
              <ul>
                {col.items.map((it) => <li key={it} className="border-t border-border py-2 text-small text-text-muted">{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )
    default:
      return null
  }
}

// Índice lateral: destaca a seção que está na tela.
function useSecaoAtiva(ids) {
  const [ativa, setAtiva] = useState(ids[0])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setAtiva(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [ids])
  return ativa
}

function Indice({ secoes }) {
  const ativa = useSecaoAtiva(secoes.map((s) => s.id))
  return (
    <nav aria-label="Seções do case" className="sticky top-32 hidden w-[196px] shrink-0 self-start lg:block">
      <ul className="flex flex-col gap-3 border-l border-border">
        {secoes.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={`-ml-px block border-l pl-3 text-[12px]/[17px] transition-colors ${ativa === s.id ? 'border-text font-medium text-text' : 'border-transparent text-text-muted hover:text-text'}`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Proximo({ atual }) {
  const i = cases.findIndex((c) => c.slug === atual)
  const prox = cases[(i + 1) % cases.length]
  return (
    <Link to={`/${prox.slug}`} className="group mt-6 flex flex-col gap-2 border-t border-border pt-8">
      <Label>Próximo case</Label>
      <span className="inline-flex items-center gap-3 font-serif text-heading text-text">{prox.card.titulo} <Arrow /></span>
    </Link>
  )
}

export default function Case({ slug }) {
  const c = cases.find((x) => x.slug === slug)
  useEffect(() => { document.title = `${c.cliente} — Leandro Andrade` }, [c])

  return (
    <Container className="flex gap-8 pt-12">
      <Indice secoes={c.secoes} />
      <article className="mx-auto w-full max-w-column lg:mx-0">
        <header>
          <Label>{c.cliente}</Label>
          <h1 className="mt-4 font-serif text-[28px]/[40px] text-text md:text-title">{c.titulo}</h1>
          <p className="mt-4 text-body text-text-muted"><Rich s={c.resumo} /></p>
          <dl className="mt-8 grid grid-cols-2 gap-8 border-t border-border pt-6">
            {[['Função', c.funcao], ['Período', c.periodo]].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1.5">
                <dt><Label as="span">{k}</Label></dt>
                <dd className="whitespace-pre-line text-small text-text">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        {c.abertura && <div className="mt-12"><Figure b={c.abertura} /></div>}

        <div className="mt-18 flex flex-col gap-18">
          {c.secoes.map((s) => (
            <section key={s.id} id={s.id} className="flex flex-col gap-4">
              <Label>{s.label}</Label>
              <h2 className="font-serif text-[21px]/[31px] text-text md:text-heading">{s.titulo}</h2>
              {s.blocos.map((b, i) => <Bloco key={i} b={b} />)}
            </section>
          ))}
          <Proximo atual={c.slug} />
        </div>
      </article>
    </Container>
  )
}
