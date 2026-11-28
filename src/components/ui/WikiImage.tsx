import { useState } from 'react'
import { useWiki } from '@/services/wiki'

interface Props {
  title?: string | string[]
  alt: string
  className?: string
  /** shown when there is no image (yet) */
  fallbackLabel?: string
  eager?: boolean
}

/** Image sourced from a Wikipedia article's lead image, with an editorial placeholder. */
export function WikiImage({ title, alt, className = '', fallbackLabel, eager }: Props) {
  const { data, isLoading } = useWiki(title)
  const [loaded, setLoaded] = useState(false)
  const src = data?.image?.src

  return (
    <div className={`relative overflow-hidden bg-cream ${className}`}>
      {!src && (
        <div className={`grain absolute inset-0 flex items-end bg-gradient-to-br from-cream via-sand to-olive-soft/50 p-4 ${isLoading ? 'animate-pulse' : ''}`}>
          {!isLoading && fallbackLabel && <span className="label-mono text-ink-soft/70">{fallbackLabel}</span>}
        </div>
      )}
      {src && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-[1.2s] ease-editorial ${
            loaded ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
          }`}
        />
      )}
    </div>
  )
}
