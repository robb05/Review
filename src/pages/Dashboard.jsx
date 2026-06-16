import { useParams } from 'react-router-dom'

// Dashboard negoziante — placeholder in M0. KPI reali arrivano in M2.
export default function Dashboard() {
  const { slug } = useParams()
  return (
    <main className="min-h-full bg-ink text-light flex items-center justify-center px-6">
      <div className="max-w-sm text-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-2 text-grey">
          Negozio: <span className="font-mono">{slug}</span>
        </p>
        <p className="mt-6 font-mono text-xs text-grey">In arrivo — M2</p>
      </div>
    </main>
  )
}
