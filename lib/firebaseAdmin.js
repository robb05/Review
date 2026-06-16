// Firebase Admin (lato server, solo nelle funzioni /api).
// Le credenziali arrivano da env e NON sono mai esposte al browser.
import { initializeApp, getApps, getApp, cert } from 'firebase-admin/app'
import { getFirestore, FieldValue } from 'firebase-admin/firestore'

function buildApp() {
  if (getApps().length) return getApp()

  const projectId = process.env.FIREBASE_PROJECT_ID
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
  // La private key nelle env ha i newline come \n letterali: li ripristino.
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      'Firebase Admin non configurato: mancano FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY',
    )
  }

  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) })
}

export const db = getFirestore(buildApp())
export { FieldValue }
