import { useEffect, useRef, useState } from 'react'
import { formatMinutes } from '@/lib/format'

function beep() {
  try {
    const ctx = new AudioContext()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.frequency.value = 880
    g.gain.setValueAtTime(0.15, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2)
    o.connect(g).connect(ctx.destination)
    o.start()
    o.stop(ctx.currentTime + 1.2)
  } catch {
    /* audio unavailable */
  }
}

export function CookingTimer({ minutes, label }: { minutes: number; label: string }) {
  const total = minutes * 60
  const [left, setLeft] = useState(total)
  const [running, setRunning] = useState(false)
  const endAt = useRef(0)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      const s = Math.max(0, Math.round((endAt.current - Date.now()) / 1000))
      setLeft(s)
      if (s === 0) {
        setRunning(false)
        beep()
      }
    }, 250)
    return () => clearInterval(id)
  }, [running])

  const start = () => {
    endAt.current = Date.now() + (left || total) * 1000
    if (!left) setLeft(total)
    setRunning(true)
  }
  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')
  const pct = 1 - left / total

  return (
    <div className="no-print mt-4 inline-flex items-center gap-3 rounded-full border border-ivory/20 py-1.5 pl-1.5 pr-4" role="timer" aria-label={`${label} timer, ${formatMinutes(minutes)}`}>
      <button
        type="button"
        onClick={running ? () => setRunning(false) : start}
        className={`label-mono rounded-full px-3 py-1.5 ${left === 0 ? 'bg-olive text-ivory' : 'bg-ivory text-ink hover:bg-terra hover:text-ivory'}`}
      >
        {running ? 'Pause' : left === 0 ? 'Done' : left < total ? 'Resume' : 'Start'}
      </button>
      <span className="font-mono text-sm tabular-nums">{mm}:{ss}</span>
      <span className="relative h-px w-16 bg-ivory/20">
        <span className="absolute inset-y-0 left-0 bg-terra-soft" style={{ width: `${pct * 100}%` }} />
      </span>
      {left < total && !running && (
        <button type="button" onClick={() => setLeft(total)} className="label-mono text-ivory/50 hover:text-ivory">Reset</button>
      )}
    </div>
  )
}
