export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden>
        <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.3" />
        <path d="M3 16h26M16 3c-5 4-5 22 0 26M16 3c5 4 5 22 0 26" stroke="var(--color-terra)" strokeWidth="1.3" />
      </svg>
      <span className="font-serif text-[1.55rem] leading-none tracking-[0.08em]">ZOVYRA</span>
    </span>
  )
}
