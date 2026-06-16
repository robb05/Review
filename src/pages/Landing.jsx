import { motion } from 'framer-motion'

// Landing pubblica del servizio — minimale in M0, si rifinisce più avanti.
export default function Landing() {
  return (
    <main className="min-h-full bg-ink text-light flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="max-w-md text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Tappa
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight">
          Recensioni in un tocco.
        </h1>
        <p className="mt-4 text-grey">
          Un tag NFC sul bancone. Il cliente avvicina il telefono e lascia la
          recensione su Google. Tu vedi i numeri crescere.
        </p>
        <p className="mt-8 font-mono text-xs text-grey">
          Setup completato — M0 ✓
        </p>
      </motion.div>
    </main>
  )
}
