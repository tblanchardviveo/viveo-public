// api/analyse-fiscale.js — Vercel Serverless Function
// Analyse fiscale d'une fiche programme. La clé Anthropic reste côté serveur (ANTHROPIC_API_KEY).
// Le navigateur n'envoie que les données du programme ; la consigne est construite ici.
import { validerProgramme, consigneAnalyse } from '../src/lib/analyseFiscale.js'
import { protegerRequete } from '../src/lib/apiSecurite.js'
import { REGLAGES } from '../src/lib/reglages.js'

export default async function handler(req, res) {
  // En pause : aucune requête n'atteint Anthropic, même si une clé est présente.
  if (!REGLAGES.assistantIA) return res.status(503).json({ error: 'Service désactivé' })
  if (!protegerRequete(req, res)) return

  const prog = validerProgramme(req.body)
  if (!prog) return res.status(400).json({ error: 'Données du programme invalides' })

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) return res.status(503).json({ error: 'Analyse indisponible' })

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 350, messages: [{ role: 'user', content: consigneAnalyse(prog) }] }),
    })
    if (!r.ok) {
      console.error('analyse-fiscale : Anthropic HTTP', r.status)
      return res.status(502).json({ error: 'Analyse indisponible' })
    }
    const data = await r.json()
    const texte = data?.content?.[0]?.text
    if (!texte) return res.status(502).json({ error: 'Analyse indisponible' })
    return res.status(200).json({ texte })
  } catch (err) {
    console.error('analyse-fiscale :', err.message)
    return res.status(500).json({ error: 'Analyse indisponible' })
  }
}
