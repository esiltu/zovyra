import { flagUrl } from '@/data/flags'

export function Flag({ cca2, className = 'h-4 w-6', title }: { cca2: string; className?: string; title?: string }) {
  const url = flagUrl(cca2)
  if (!url) return <span className={`inline-block bg-sand ${className}`} aria-hidden />
  return <img src={url} alt={title ? `Flag of ${title}` : ''} className={`inline-block object-cover shadow-[0_0_0_1px_rgba(0,0,0,0.08)] ${className}`} loading="lazy" />
}
