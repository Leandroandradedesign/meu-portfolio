// Botão: ação na própria página (não leva a outro lugar). Ex.: Copiar.
// Pílula com borda e fundo branco = "clicável". Tags são planas, para não confundir.
// A área de toque cresce 8px para cada lado (44px no celular) sem mudar o visual.
export function Button({ children, icon, onClick, type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-pill border border-border bg-surface px-3 py-1 text-label font-medium text-text transition-colors after:absolute after:-inset-2 after:content-[''] hover:border-text-muted"
    >
      {icon}
      {children}
    </button>
  )
}

export function IconCopy() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export function IconCheck() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Tag: só informa. Plana, sem borda.
export function Tag({ children }) {
  return <span className="inline-block rounded-pill bg-surface-subtle px-3 py-1 text-[12px] font-medium leading-5 text-text-muted">{children}</span>
}
