// Roteador mínimo: troca de página sem recarregar, usando o endereço do navegador.
// Analogia: é o "prototype" do Figma ligando as telas, só que no código.
import { useEffect, useState } from 'react'

export function navigate(to) {
  const [path, hash] = to.split('#')
  if (path && path !== window.location.pathname) {
    window.history.pushState({}, '', to)
    window.dispatchEvent(new Event('popstate'))
    if (!hash) window.scrollTo(0, 0)
  }
  if (hash) {
    // espera a página nova desenhar antes de rolar até a âncora
    requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView())
    if (!path || path === window.location.pathname) window.history.replaceState({}, '', to)
  }
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  return path
}
