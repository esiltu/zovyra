import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import Globe, { type GlobeMethods } from 'react-globe.gl'
import { loadCountryFeatures, type CountryFeature } from '@/data/geo'
import type { Country } from '@/data/countries'
import { getCountry } from '@/data/countries'
import { editorials } from '@/data/curated'
import { GlobeCountryCard } from './GlobeCountryCard'
import { useElementSize } from './useElementSize'
import { asset } from '@/lib/asset'

export interface WorldGlobeHandle {
  flyTo: (c: Country, pin?: boolean) => void
}
interface Props {
  onDiscover: (c: Country) => void
}

const markers = editorials.map((e) => getCountry(e.code)!).map((c) => ({ lat: c.latlng[0], lng: c.latlng[1], country: c }))
const touchDevice = () => typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

export const WorldGlobe = forwardRef<WorldGlobeHandle, Props>(function WorldGlobe({ onDiscover }, ref) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined)
  const cardRef = useRef<HTMLDivElement>(null)
  const { ref: wrapRef, width, height } = useElementSize<HTMLDivElement>()
  const [features, setFeatures] = useState<CountryFeature[]>([])
  const [hover, setHover] = useState<CountryFeature | null>(null)
  const [pinned, setPinned] = useState<Country | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    loadCountryFeatures().then(setFeatures)
  }, [])

  const setAutoRotate = (on: boolean) => {
    const controls = globeRef.current?.controls()
    if (controls) controls.autoRotate = on
  }

  const flyTo = useCallback((c: Country, pin = true) => {
    setAutoRotate(false)
    globeRef.current?.pointOfView({ lat: c.latlng[0], lng: c.latlng[1], altitude: 1.5 }, 1400)
    if (pin) setPinned(c)
  }, [])
  useImperativeHandle(ref, () => ({ flyTo }), [flyTo])

  const handleReady = () => {
    const g = globeRef.current
    if (!g) return
    const controls = g.controls()
    controls.autoRotate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    controls.autoRotateSpeed = 0.35
    controls.enableDamping = true
    controls.minDistance = 140
    controls.maxDistance = 520
    g.pointOfView({ lat: 22, lng: 12, altitude: window.innerWidth < 768 ? 3.3 : 2.4 })
    setReady(true)
  }

  const handleClick = useCallback(
    (f: CountryFeature | null) => {
      const c = f?.country
      if (!c) return
      if (touchDevice() && pinned?.code !== c.code) return flyTo(c)
      setAutoRotate(false)
      setPinned(null)
      globeRef.current?.pointOfView({ lat: c.latlng[0], lng: c.latlng[1], altitude: 0.75 }, 1300)
      onDiscover(c)
    },
    [flyTo, onDiscover, pinned],
  )

  const handleHover = useCallback((f: CountryFeature | null) => {
    setHover(f?.country ? f : null)
    if (!pinned) setAutoRotate(!f)
    if (wrapRef.current) wrapRef.current.style.cursor = f?.country ? 'pointer' : 'grab'
  }, [pinned, wrapRef])

  // Card follows the pointer without re-rendering the globe
  const onPointerMove = (e: React.PointerEvent) => {
    const el = cardRef.current
    if (!el || !wrapRef.current) return
    const r = wrapRef.current.getBoundingClientRect()
    const x = Math.min(e.clientX - r.left + 24, r.width - 340)
    const y = Math.min(e.clientY - r.top + 24, r.height - 360)
    el.style.transform = `translate3d(${x}px, ${Math.max(y, 80)}px, 0)`
  }

  const capColor = useCallback((d: object) => (d === hover ? 'rgba(217,140,104,0.55)' : 'rgba(246,241,231,0.035)'), [hover])
  const strokeColor = useCallback((d: object) => (d === hover ? '#f6f1e7' : 'rgba(246,241,231,0.28)'), [hover])
  const altitude = useCallback((d: object) => (d === hover ? 0.035 : 0.006), [hover])
  const sideColor = useCallback(() => 'rgba(184,92,56,0.35)', [])
  const ringColor = useCallback(() => (t: number) => `rgba(217,140,104,${1 - t})`, [])
  const pointColor = useCallback(() => '#f2c3a5', [])

  const hoverCountry = hover?.country ?? null
  const cardCountry = pinned ?? hoverCountry
  const data = useMemo(() => features.filter((f) => f.properties.name !== 'Antarctica'), [features])

  return (
    <div ref={wrapRef} className="absolute inset-0" onPointerMove={onPointerMove}>
      <div className={`size-full transition-opacity duration-[1.6s] ${ready ? 'opacity-100' : 'opacity-0'}`}>
        {width > 0 && (
          <Globe
            ref={globeRef}
            width={width}
            height={height}
            backgroundColor="rgba(0,0,0,0)"
            globeImageUrl={asset('textures/earth-blue-marble.jpg')}
            bumpImageUrl={asset('textures/earth-topology.png')}
            showAtmosphere
            atmosphereColor="#f0b48c"
            atmosphereAltitude={0.2}
            polygonsData={data}
            polygonAltitude={altitude}
            polygonCapColor={capColor}
            polygonSideColor={sideColor}
            polygonStrokeColor={strokeColor}
            polygonsTransitionDuration={260}
            onPolygonHover={handleHover as (f: object | null) => void}
            onPolygonClick={handleClick as (f: object) => void}
            ringsData={markers}
            ringColor={ringColor}
            ringMaxRadius={3.2}
            ringPropagationSpeed={1.4}
            ringRepeatPeriod={1600}
            pointsData={markers}
            pointColor={pointColor}
            pointAltitude={0.012}
            pointRadius={0.32}
            onPointClick={(p) => handleClick({ country: (p as (typeof markers)[number]).country } as CountryFeature)}
            onGlobeReady={handleReady}
          />
        )}
      </div>
      <div ref={cardRef} className="pointer-events-none absolute left-0 top-0 z-10 hidden will-change-transform md:block">
        {!pinned && <GlobeCountryCard country={hoverCountry} />}
      </div>
      {pinned && (
        <div className="absolute inset-x-4 bottom-28 z-20 md:inset-x-auto md:bottom-auto md:right-10 md:top-1/3" onPointerDown={(e) => e.stopPropagation()}>
          <GlobeCountryCard country={cardCountry} pinned onDiscover={onDiscover} onClose={() => setPinned(null)} />
        </div>
      )}
    </div>
  )
})
