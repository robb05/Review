import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import Scan from './pages/Scan.jsx'
import Dashboard from './pages/Dashboard.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/scan/:slug" element={<Scan />} />
      <Route path="/dashboard/:slug" element={<Dashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
