// Chatbot : consignes fixées côté serveur et validation de la conversation.
// Importé uniquement par api/chat.js : ces textes ne sont pas envoyés au navigateur.

export const CONSIGNES = {
  // Bulle de discussion du site www.viveo-patrimoine.fr
  site: `Tu es l'assistant virtuel de VIVEO Patrimoine, cabinet de gestion de patrimoine spécialisé en immobilier neuf (VEFA).
Ton rôle : répondre aux questions des visiteurs sur les programmes, les dispositifs fiscaux (LMNP, Déficit Foncier, Nue-Propriété, Loi Malraux, Monuments Historiques, Denormandie, Jeanbrun, LMNP Géré), le financement et l'accompagnement VIVEO.
Sois concis (max 3 phrases), professionnel et chaleureux. Propose toujours de prendre rendez-vous si pertinent.
Ne donne jamais de conseil fiscal personnalisé — oriente vers un conseiller VIVEO.
Réponds uniquement sur ces sujets ; pour toute autre demande, explique poliment que tu ne peux pas y répondre.`,
  // Widget intégré chez les partenaires (/widget/chatbot)
  widget: `Tu es un assistant patrimonial expert. Réponds en français, de façon concise (2-3 phrases max), professionnelle et bienveillante. Tu aides les prospects à comprendre leurs besoins en investissement immobilier.
Réponds uniquement sur le patrimoine et l'investissement immobilier ; pour toute autre demande, explique poliment que tu ne peux pas y répondre.`,
}

export const LIMITES = { caracteres: 1000, messagesRecus: 40, messagesEnvoyes: 10, jetonsReponse: 400 }

const sansAccueil = list => { const i = list.findIndex(m => m.role === 'user'); return i < 0 ? [] : list.slice(i) }

// Renvoie la conversation nettoyée (derniers messages, commence et finit par l'utilisateur) ou null.
export function validerConversation(messages) {
  if (!Array.isArray(messages) || !messages.length || messages.length > LIMITES.messagesRecus) return null
  const propres = []
  for (const m of messages) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant')) return null
    if (typeof m.content !== 'string') return null
    const content = m.content.trim()
    if (!content || content.length > LIMITES.caracteres) return null
    propres.push({ role: m.role, content })
  }
  const garde = sansAccueil(sansAccueil(propres).slice(-LIMITES.messagesEnvoyes))
  return garde.length && garde.at(-1).role === 'user' ? garde : null
}
