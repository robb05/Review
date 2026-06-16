# Tappa — guida architetturale (CLAUDE.md)

Servizio in abbonamento per piccoli negozi (bar, ristoranti, barbieri, B&B,
officine): raccoglie recensioni Google tramite tag **NFC + QR**. Il cliente
avvicina il telefono a una targhetta → si apre una pagina → in un tocco lascia
la recensione su Google. Il negoziante paga un canone e ha una dashboard.

Il valore non è la card: è il **servizio ricorrente** (analytics, gestione
feedback, reputazione). Costruiamo di conseguenza.

> Nome provvisorio: **Tappa**. Dominio placeholder: `tappa.it`.

---

## ⛔️ I 3 vincoli NON negoziabili

1. **Niente review gating.** La pagina cliente mostra a TUTTI le stesse due
   opzioni, allo stesso livello: "Recensione Google" e "Scrivici in privato".
   NON si deviano i clienti scontenti lontano da Google. È vietato dalle policy
   Google. Le due vie sono SEMPRE entrambe visibili e paritarie.
2. **Il tag fisico punta SEMPRE al nostro dominio**, mai diretto a Google.
   Es. `tappa.it/r/{slug}`. Place ID e destinazione si cambiano dal database
   senza riscrivere i tag.
3. **Rimando recensione Google = link writereview col Place ID**, non l'URL del
   profilo. Formato ESATTO:
   `https://search.google.com/local/writereview?placeid={PLACE_ID}`
   Apre direttamente il box recensione con le stelle. Il Place ID (`ChIJ...`) è
   salvato per ogni negozio in Firestore.

---

## Stack tecnico (rispettalo)

- **Frontend**: React 18 + Vite + Tailwind CSS + Framer Motion
- **Backend / redirect**: funzioni serverless su **Vercel** (`/api/...`)
- **Database**: **Firebase Firestore** (client SDK nel browser, Admin SDK nelle
  funzioni)
- **Pagamenti**: Stripe (M3 — all'inizio anche solo Payment Links manuali)
- **Deploy**: Vercel
- **Font**: DM Sans (display + body), monospace di sistema per i link tecnici

---

## Design system (deriva da questi token, non inventarne altri)

| Token      | Hex       | Uso                                   |
| ---------- | --------- | ------------------------------------- |
| `--ink`    | `#10182B` | sfondo scuro / testo forte            |
| `--accent` | `#FF5A36` | arancio segnale, CTA primarie         |
| `--gold`   | `#F5B301` | recensione Google / stelle            |
| `--grey`   | `#5B6478` | testo secondario                      |
| `--light`  | `#F1F3F7` | superfici chiare                      |

In Tailwind sono le classi `ink / accent / gold / grey / light`. Stessi valori
duplicati in `src/lib/theme.js` per l'uso in JS (grafici, animazioni).

- **Pagina cliente**: pulita, mobile-first, bottoni grandi tappabili, animazioni
  leggere (Framer Motion) sull'ingresso e sul tap. Si apre istantanea dopo il
  tap — niente caricamenti lenti.
- **Dashboard**: scura, densa ma ordinata, card con bordo sottile.

---

## Modello dati Firestore

```
shops/{slug}                       // es. slug = "barmario"
  name: string                     // "Bar Mario"
  city: string                     // "Torino"
  active: boolean                  // false = link spento (cliente disdetto)
  placeId: string                  // "ChIJ..." per il writereview
  googleProfileUrl: string         // fallback se placeId mancante
  instagramUrl: string             // link reale IG (può essere vuoto)
  tiktokUrl: string                // link reale TikTok (può essere vuoto)
  plan: "trial" | "base" | "pro"
  trialEndsAt: timestamp
  stripeCustomerId: string         // M3
  createdAt: timestamp
  counters:                        // contatori aggregati
    taps: number
    googleClicks: number
    privateFeedback: number
    instagramClicks: number
    tiktokClicks: number

shops/{slug}/feedback/{id}         // messaggi privati
  text: string
  createdAt: timestamp
  handled: boolean

shops/{slug}/events/{id}           // log grezzo per analytics
  type: "tap" | "google" | "private" | "instagram" | "tiktok"
  source: string                   // "cassa" | "tavolo" | "specchio" ... da ?s=
  createdAt: timestamp
```

---

## Rotte e pagine

### Backend (Vercel functions, `/api`)

- `GET /api/r/[slug]` → incrementa `counters.taps`, logga evento `tap`, fa
  **302** verso `/scan/[slug]`. Se `active === false` o slug inesistente →
  redirect alla home. Accetta `?s=cassa` per tracciare il punto di contatto.
- `GET /api/go/[slug]/[dest]` → `dest` = `google | instagram | tiktok`. Registra
  il click, incrementa il contatore giusto, poi **302** verso la destinazione
  reale (writereview per google, url social per gli altri). Così contiamo TUTTI
  i rimandi finali e l'URL fisico resta sempre il nostro.

`vercel.json` espone gli alias puliti `/r/:slug` e `/go/:slug/:dest`.

### Frontend (React)

- `/scan/:slug` → **pagina cliente** (la più importante). Header col nome
  negozio, "Com'è andata?", due bottoni paritari (Google / privato) che puntano
  a `/api/go/...`, e in fondo — più piccola, separata — la riga social (IG +
  TikTok) solo se i rispettivi url esistono. Step privato con textarea che
  scrive in `feedback`. Schermata di ringraziamento.
- `/dashboard/:slug` → **dashboard negoziante**: KPI, grafico ultimi 6 mesi,
  lista feedback con toggle `handled`, stato link + punti di contatto.
  (Auth in M3; in M0–M2 slug in chiaro per sviluppo.)
- `/` → landing pubblica del servizio (minimale all'inizio).

---

## Struttura cartelle

```
/api                  Vercel serverless functions (redirect + counters)
  r/[slug].js
  go/[slug]/[dest].js
/lib                  codice server condiviso
  firebaseAdmin.js    init Firebase Admin (credenziali da env)
/src
  main.jsx, App.jsx   bootstrap + router
  index.css           Tailwind
  lib/
    firebaseClient.js init Firebase client (config da VITE_*)
    theme.js          token di design in JS
  pages/              Landing, Scan, Dashboard, NotFound
  components/         UI riutilizzabile
CLAUDE.md             questo file
```

---

## Segreti & ambiente

- Tutte le chiavi in env (`.env` locale + Vercel env). **Mai** hardcoded.
- `.env` è in `.gitignore`. Il template è `.env.example`.
- Client: variabili con prefisso `VITE_` (esposte al browser, è ok per la
  config Firebase web).
- Server: `FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY`
  (service account, MAI esposte).

---

## Milestone

- **M0 — Setup** ✓ scaffold Vite+React+Tailwind, struttura, init Firebase,
  deploy-ready, questo CLAUDE.md.
- **M1 — Cuore**: `/api/r/[slug]`, pagina `/scan/:slug` a due vie, `/api/go/...`,
  writereview Google col Place ID, social opzionali. **Valida tutto.**
- **M2 — Dashboard**: KPI reali, grafico 6 mesi, gestione feedback, QR per slug.
- **M3 — Abbonamenti + auth**: Stripe, `active`/`plan` dal pagamento, login.
- **M4 — Rifinitura**: animazioni, stati errore/vuoto, "link spento",
  multi-punto-contatto (`?s=`), export.

Lavora **una milestone alla volta**; fai testare prima di passare oltre.
