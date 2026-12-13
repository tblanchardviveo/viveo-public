// Protections communes aux fonctions /api qui appellent Claude (côté serveur uniquement).

const PRODUCTION = 'https://www.viveo-patrimoine.fr'
// Préversions Vercel de ce projet : viveo-public-<identifiant>-tblanchardviveos-projects.vercel.app
const PREVERSION = /^https:\/\/viveo-public-[a-z0-9-]+-tblanchardviveos-projects\.vercel\.app$/
const LOCAL = /^http:\/\/localhost:\d+$/
const TAILLE_MAX = 20000 // caractères du corps JSON

export function origineAutorisee(origin) {
  if (typeof origin !== 'string') return false
  if (origin === PRODUCTION || PREVERSION.test(origin)) return true
  return process.env.VERCEL_ENV === 'development' && LOCAL.test(origin)
}

// Renvoie true si la requête peut continuer ; sinon la réponse est déjà envoyée.
// Note : l'en-tête Origin bloque les autres sites web, pas un script qui l'imite ;
// la consigne fixe et les limites de taille restent la protection principale.
export function protegerRequete(req, res) {
  const origin = req.headers?.origin
  const autorisee = origineAutorisee(origin)
  res.setHeader('Vary', 'Origin')
  if (autorisee) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  }
  if (req.method === 'OPTIONS') { res.status(autorisee ? 204 : 403).end(); return false }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Méthode non autorisée' }); return false }
  if (!autorisee) { res.status(403).json({ error: 'Origine non autorisée' }); return false }
  if (JSON.stringify(req.body ?? '').length > TAILLE_MAX) { res.status(413).json({ error: 'Requête trop volumineuse' }); return false }
  return true
}
