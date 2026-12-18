export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M18 27C18 20 18 14 18 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M18 19C14 18.5 11.5 15.5 12 12C15 12.5 17.5 15 18 19Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M18 16C22 15.5 24.5 12.5 24 9C21 9.5 18.5 12 18 16Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="14" cy="22.5" r="1.5" fill="currentColor" />
      <circle cx="22" cy="21.5" r="1.5" fill="currentColor" />
    </svg>
  )
}
