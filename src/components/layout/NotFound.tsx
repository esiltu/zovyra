import { Link, useRouteError } from 'react-router'

export function NotFound() {
  const error = useRouteError() as Error | undefined
  return (
    <section className="container-ed flex min-h-[80dvh] flex-col justify-center pt-24">
      <p className="label-mono text-terra">{error ? 'Something went off course' : '404 — Uncharted'}</p>
      <h1 className="mt-4 font-serif text-6xl leading-none md:text-8xl">This place isn’t on our map.</h1>
      <p className="mt-6 max-w-md text-ink-soft">{error?.message ?? 'The page you were looking for does not exist, or has moved.'}</p>
      <Link to="/" className="label-mono mt-10 self-start rounded-full bg-ink px-6 py-4 text-ivory transition-colors hover:bg-terra">
        Back to the globe
      </Link>
    </section>
  )
}
