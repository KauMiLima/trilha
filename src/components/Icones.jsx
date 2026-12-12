// Ícones em SVG (traço), no estilo da biblioteca Lucide
function Icone({ children, tamanho = 18 }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function IconeCheck(props) {
  return <Icone {...props}><path d="M20 6 9 17l-5-5" /></Icone>
}

export function IconeMais(props) {
  return <Icone {...props}><path d="M12 5v14M5 12h14" /></Icone>
}

export function IconeLapis(props) {
  return (
    <Icone {...props}>
      <path d="M21.17 6.81a2.82 2.82 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z" />
      <path d="m15 5 4 4" />
    </Icone>
  )
}

export function IconeSol(props) {
  return (
    <Icone {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </Icone>
  )
}

export function IconeLua(props) {
  return <Icone {...props}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></Icone>
}

export function IconeMonitor(props) {
  return (
    <Icone {...props}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </Icone>
  )
}
