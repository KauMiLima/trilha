export default function Logo({ tamanho = 32 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--marca)" />
      <path
        d="M8 24.5c5.5 0 3.5-7.5 9-7.5s4.5-7.5 7-8.5"
        fill="none"
        stroke="var(--sobre-marca)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="0.1 4.4"
      />
      <circle cx="24.2" cy="8.4" r="2.4" fill="var(--sobre-marca)" />
    </svg>
  )
}
