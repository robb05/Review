import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="min-h-full bg-ink text-light flex items-center justify-center px-6">
      <div className="max-w-sm text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          404
        </p>
        <h1 className="mt-3 text-2xl font-bold">Pagina non trovata</h1>
        <Link to="/" className="mt-6 inline-block text-grey underline">
          Torna alla home
        </Link>
      </div>
    </main>
  )
}
