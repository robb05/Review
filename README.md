# Tappa

Servizio recensioni NFC per piccoli negozi. Tag NFC/QR → pagina cliente a due
vie (Google + privato) → recensione Google col Place ID. Dashboard analytics per
il negoziante.

Architettura, design system, modello dati e vincoli: vedi **[CLAUDE.md](./CLAUDE.md)**.

## Sviluppo locale

```bash
npm install
cp .env.example .env   # riempi i valori (Firebase, ecc.)
npm run dev            # frontend Vite su http://localhost:5173
```

> Le funzioni `/api/*` girano su Vercel. Per provarle in locale serve
> `vercel dev` (Vercel CLI). Arrivano con M1.

## Stack

React 18 · Vite · Tailwind CSS · Framer Motion · Firebase Firestore · Vercel ·
Stripe (M3).

## Stato

- **M0 — Setup** ✓
- M1 — Cuore del prodotto (in arrivo)
- M2 — Dashboard
- M3 — Abbonamenti + auth
- M4 — Rifinitura
