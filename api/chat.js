// api/chat.js — Vercel Serverless Function
// Chatbot VIVEO : la consigne est choisie côté serveur selon le profil (site ou widget).
// Le navigateur n'envoie que le profil et la conversation, validée et bornée.
import { protegerRequete } from '../src/lib/apiSecurite.js'
import { REGLAGES } from '../src/lib/reglages.js'
import { CONSIGNES, LIMITES, validerConversation } from '../src/lib/chatbot.js'

export default async function handler(req, res) {
  // En pause : aucune requête n'atteint Anthropic, même si une clé est présente.
  if (!REGLAGES.assistantIA) return res.status(503).json({ error: 'Service désactivé' })
  if (!protegerRequete(req, res)) return

  const { profil, messages } = req.body || {}
  const system = Object.hasOwn(CONSIGNES, profil) ? CONSIGNES[profil] : null
  const conversation = validerConversation(messages)
  if (!system || !conversation) return res.status(400).json({ error: 'Requête invalide' })

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) return res.status(503).json({ error: 'Assistant indisponible' })

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: 'claude-haiku-4-5-20251001', max_tokens: LIMITES.jetonsReponse, system, messages: conversation }),
    })
    if (!r.ok) {
      console.error('chat : Anthropic HTTP', r.status)
      return res.status(502).json({ error: 'Assistant indisponible' })
    }
    const data = await r.json()
    const texte = data?.content?.[0]?.text
    if (!texte) return res.status(502).json({ error: 'Assistant indisponible' })
    return res.status(200).json({ texte })
  } catch (err) {
    console.error('chat :', err.message)
    return res.status(500).json({ error: 'Assistant indisponible' })
  }
}
