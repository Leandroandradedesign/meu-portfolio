import { useEffect } from 'react'
import { sobre } from '../content'
import { Container } from '../components/ui'
import figma from '../assets/icons/figma.svg'
import claude from '../assets/icons/claude.svg'
import vscode from '../assets/icons/vscode.svg'

const ferramentas = [
  { nome: 'Figma', src: figma },
  { nome: 'Claude', src: claude },
  { nome: 'Visual Studio Code', src: vscode },
]

function Divisor({ children }) {
  return (
    <div className="flex items-center gap-2.5">
      <h2 className="shrink-0 text-small text-text-muted">{children}</h2>
      <span className="h-px flex-1 bg-border" aria-hidden />
    </div>
  )
}

export default function Sobre() {
  useEffect(() => { document.title = 'Sobre — Leandro Andrade' }, [])
  return (
    <Container className="pt-12">
      <div className="mx-auto flex max-w-column flex-col gap-20">
        <section className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:gap-4">
          <div className="flex flex-col gap-6 sm:w-[484px]">
            <h1 className="font-serif text-[28px]/[40px] text-text md:text-title">{sobre.titulo}</h1>
            <div className="flex flex-col gap-3">
              {sobre.bio.map((p) => <p key={p} className="text-body text-text-muted">{p}</p>)}
            </div>
          </div>
          <img src="/img/foto.webp" alt="Foto de Leandro Andrade" width="200" height="200" className="size-32 rounded-full object-cover grayscale sm:ml-auto sm:size-[200px]" />
        </section>

        <section className="flex flex-col gap-6">
          <Divisor>Ferramentas que uso</Divisor>
          <ul className="flex items-center gap-20">
            {ferramentas.map((f) => (
              <li key={f.nome} className="flex size-12 items-center justify-center">
                <img src={f.src} alt={f.nome} title={f.nome} className="max-h-10 w-auto" />
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-6">
          <Divisor>Carreira</Divisor>
          <ol className="flex flex-col gap-12">
            {sobre.carreira.map((c) => (
              <li key={c.empresa} className="flex flex-col gap-2">
                <p className="text-[12px] font-medium uppercase leading-[18px] tracking-[0.02em] text-text-muted">{c.periodo}</p>
                <div>
                  <h3 className="font-serif text-company font-medium text-text">{c.empresa}</h3>
                  <p className="text-small font-medium text-text-muted">{c.cargo}</p>
                </div>
                <p className="text-body text-text-muted">{c.texto}</p>
                <ul className="mt-1 flex flex-wrap gap-2">
                  {c.tags.map((t) => <li key={t} className="rounded-pill border border-border bg-surface px-3 py-1 text-[12px] font-medium leading-5 text-text">{t}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Container>
  )
}
