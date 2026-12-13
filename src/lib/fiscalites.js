// Étiquettes fiscales affichées sur les programmes : liste blanche des dispositifs en vigueur.
// Toute autre valeur venant de la synchronisation Nexity (dispositif terminé, « NON DEFINIE »…) est masquée.
export const FISCALITES_VALIDES = [
  'LMNP/LMP', 'JEANBRUN', 'LLI TVA 10%', 'DEFICIT FONCIER', 'ZONE QPV/ANRU TVA 5,5%',
  'NUE-PROPRIETE', 'MALRAUX', 'MONUMENTS HISTORIQUES', 'DENORMANDIE',
]

export function filtrerFiscalites(liste) {
  return [...new Set((liste || []).filter(f => FISCALITES_VALIDES.includes(f)))]
}
