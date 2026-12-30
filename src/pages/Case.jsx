import { useEffect, useRef, useState } from 'react'
import { Link } from '../components/Link'
import { cases } from '../content'
import { Container, Label, Rich } from '../components/ui'
import { Arrow } from '../components/Links'
import mapaSol from '../assets/mapa-sol.svg?raw'

// O SVG do mapa vem com largura fixa; tirar width/height deixa ele fluido.
const mapa = mapaSol.replace(/\swidth="1000" height="690"/, '')

function IconExpand() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9" />
    </svg>
  )
}

// Figura que amplia ao toque: abre em tela cheia (dialog nativo; fecha pelo botão, Esc ou clique fora).
// Abre no tamanho da tela; no celular, a pessoa amplia com os dedos (pinça), como na galeria.
function Ampliavel({ alt, caption, miniatura, grande }) {
  const ref = useRef(null)
  const fecharRef = useRef(null)
  const abrir = () => { ref.current.showModal(); fecharRef.current.focus(); document.body.style.overflow = 'hidden' }
  const fechar = () => ref.current.close()
  return (
    <figure className="flex flex-col gap-3">
      <button
        type="button" onClick={abrir} aria-label={`Ampliar: ${alt}`}
        className="group relative block cursor-zoom-in overflow-hidden rounded-card bg-surface-subtle text-left"
      >
        {miniatura}
        <span className="absolute right-3 bottom-3 flex size-8 items-center justify-center rounded-pill border border-border bg-surface/90 text-text-muted transition-colors group-hover:text-text">
          <IconExpand />
        </span>
      </button>
      {caption && <figcaption className="text-caption text-text-muted">{caption}</figcaption>}
      <dialog
        ref={ref} onClose={() => { document.body.style.overflow = '' }} onClick={fechar}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-text p-0 backdrop:bg-text"
      >
        <div className="flex min-h-full flex-col items-center justify-center gap-4 px-4 py-16 md:p-10">
          {grande}
          {caption && <p className="max-w-column text-center text-caption text-white/70">{caption}</p>}
        </div>
        <button
          ref={fecharRef} type="button" onClick={fechar} aria-label="Fechar"
          className="fixed top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-pill bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-white"
        >
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
        </button>
      </dialog>
    </figure>
  )
}

function Figure({ b }) {
  return (
    <Ampliavel
      alt={b.alt} caption={b.caption}
      miniatura={
        <img
          src={b.src} alt={b.alt} width={b.w} height={b.h} loading="lazy"
          className={b.fit ? 'mx-auto aspect-[700/420] h-auto w-full object-contain p-6' : 'h-auto w-full'}
        />
      }
      grande={
        <img
          src={b.src} alt=""
          className="h-auto max-h-[calc(100dvh-12rem)] w-auto max-w-full object-contain"
        />
      }
    />
  )
}

const MAPA_ALT = 'Mapa de comportamento da Sol: identificação, escuta da intenção, qualificação e handoff'

function Mapa({ b }) {
  return (
    <Ampliavel
      alt={MAPA_ALT} caption={b.caption}
      miniatura={<div className="mapa p-4 md:p-8" role="img" aria-label={MAPA_ALT} dangerouslySetInnerHTML={{ __html: mapa }} />}
      grande={<div className="mapa w-full rounded-card bg-surface-subtle p-4 md:w-[min(1100px,90vw,calc((100dvh-12rem)*1.4))] md:p-8" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mapa }} />}
    />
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
      return <Mapa b={b} />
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
