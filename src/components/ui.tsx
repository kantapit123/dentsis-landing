export function Check({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M4.5 10.5l3.8 3.8 7.2-8.6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SectionHead({ title, lede, dark }: { title: string; lede?: string; dark?: boolean }) {
  return (
    <div className="flex max-w-[46rem] flex-col gap-5">
      <h2 className={`h2 whitespace-pre-line ${dark ? 'text-white' : ''}`}>{title}</h2>
      {lede && <p className={`lede ${dark ? '!text-teal-soft' : ''}`}>{lede}</p>}
    </div>
  )
}
