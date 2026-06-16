import { useParams } from 'react-router-dom'

// Pagina cliente — placeholder in M0. Il cuore a due vie arriva in M1.
export default function Scan() {
  const { slug } = useParams()
  return (
    <main className="min-h-full bg-light text-ink flex items-center justify-center px-6">
      <div className="max-w-sm text-center">
        <h1 className="text-2xl font-bold">Pagina cliente</h1>
        <p className="mt-2 text-grey">
          Negozio: <span className="font-mono">{slug}</span>
        </p>
        <p className="mt-6 font-mono text-xs text-grey">In arrivo — M1</p>
      </div>
    </main>
  )
}
