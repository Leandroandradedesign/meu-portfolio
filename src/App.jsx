import { useEffect } from 'react'
// Estrutura do site: cabeçalho, a página da vez e rodapé.
// O conteúdo (textos e imagens) fica em src/content.js.
import { usePath } from './router'
import { cases } from './content'
import { Header, Footer, Container } from './components/ui'
import Home from './pages/Home'
import Case from './pages/Case'
import Sobre from './pages/Sobre'

function NaoEncontrada() {
  useEffect(() => { document.title = 'Página não encontrada — Leandro Andrade' }, [])
  return (
    <Container className="pt-12">
      <h1 className="font-serif text-title text-text">Página não encontrada.</h1>
      <a href="/" className="mt-4 inline-block text-body text-text-muted underline underline-offset-4">Voltar para o início</a>
    </Container>
  )
}

function Pagina({ path }) {
  const slug = path.replace(/^\/|\/$/g, '')
  if (slug === '') return <Home />
  if (slug === 'sobre') return <Sobre />
  if (cases.some((c) => c.slug === slug)) return <Case key={slug} slug={slug} />
  return <NaoEncontrada />
}

export default function App() {
  const path = usePath()
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Pagina path={path} />
      </main>
      <Footer />
    </div>
  )
}
