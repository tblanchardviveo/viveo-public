// Analyse fiscale d'un programme : validation des données et consigne envoyée à Claude.
// Utilisé côté serveur uniquement (api/analyse-fiscale.js) ; aucune clé ici.
import { filtrerFiscalites } from './fiscalites.js'

const texte = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max) : '')

export function validerProgramme(input) {
  if (!input || typeof input !== 'object') return null
  const libelle = texte(input.libelle, 120), ville = texte(input.ville, 80)
  const fiscalites = filtrerFiscalites(Array.isArray(input.fiscalites) ? input.fiscalites : [])
  if (!libelle || !ville || !fiscalites.length) return null
  const zone = /^ZONE [A-Z0-9 ]{1,6}$/.test(input.zone_fiscale || '') ? input.zone_fiscale : null
  const prix = Number(input.prixMin)
  return { libelle, ville, zone_fiscale: zone, fiscalites, prixMin: Number.isFinite(prix) && prix > 0 && prix < 1e8 ? prix : null }
}

export function consigneAnalyse(p) {
  const prix = p.prixMin ? Math.round(p.prixMin).toLocaleString('fr-FR') + ' €' : 'non communiqué'
  return `Programme immobilier neuf "${p.libelle}" à ${p.ville} (${p.zone_fiscale || 'zone non précisée'}). Dispositifs fiscaux disponibles : ${p.fiscalites.join(', ')}. Prix à partir de ${prix}. En 150 mots maximum, rédigez une analyse fiscale concise expliquant quel dispositif est le plus adapté pour un investisseur type et pourquoi, avec un exemple chiffré simplifié (loyer, rendement ou économie fiscale). Ton expert et accessible.`
}
