// Table unique des pages : titre, description, indexation.
// Fichier JS pur (sans JSX) : il est aussi lu par scripts/prerender.mjs.
const S = ' | VIVEO Patrimoine'
const r = (path, title, description, index = true) => ({ path, title: title + S, description, index, sitemap: index && !path.includes(':') })

export const ROUTES = [
  r('/', 'Conseil en immobilier neuf (VEFA)', "Conseil indépendant en immobilier neuf : sélection de programmes, accompagnement de la réservation à la remise des clés. 27 ans d'expérience côté promoteur."),
  r('/programmes', 'Programmes immobiliers neufs', 'Programmes immobiliers neufs en France : filtrez par ville, région, budget, nombre de pièces, zone et dispositif fiscal.'),
  r('/programmes/:id', 'Programme immobilier neuf', 'Fiche programme neuf : lots disponibles, prix, livraison, localisation et dispositifs fiscaux.', false),
  r('/se-loger', 'Résidence principale ou secondaire dans le neuf', 'Acheter sa résidence principale ou secondaire dans le neuf : PTZ, frais de notaire réduits, garanties, suivi de chantier en VEFA.'),
  r('/investir', 'Investir dans l\'immobilier', 'Investissement immobilier : LMNP, nue-propriété, déficit foncier, Jeanbrun, Malraux, Monuments historiques, Denormandie.'),
  r('/approche-viveo', 'Notre approche', 'La méthode VIVEO Patrimoine : écoute, stratégie sur mesure, sélection des programmes et accompagnement jusqu\'à la livraison.'),
  r('/financement', 'Financement immobilier', 'Financement de votre projet immobilier neuf : PTZ, prêt relais, crédit investisseur, financement transfrontalier.'),
  r('/international', 'Investir depuis l\'étranger', 'Investir dans l\'immobilier neuf en France depuis l\'étranger : accompagnement et financement des non-résidents.'),
  r('/simulateurs', 'Simulateurs immobiliers', 'Simulateurs gratuits : PTZ 2026, TVA réduite 5,5 %, capacité d\'emprunt, LMNP à l\'amortissement, rendement locatif net.'),
  r('/simulateur-ptz', 'Simulateur PTZ 2026', 'Calculez votre éligibilité et le montant de votre prêt à taux zéro selon la zone, vos revenus et votre foyer.'),
  r('/simulateur-tva', 'Simulateur TVA réduite 5,5 %', 'Vérifiez si votre achat en VEFA peut bénéficier de la TVA réduite à 5,5 % en zone ANRU ou QPV.'),
  r('/simulateur-credit', 'Simulateur de crédit immobilier', 'Calculez vos mensualités et votre capacité d\'emprunt, avec et sans PTZ.'),
  r('/simulateur-lmnp', 'Simulateur LMNP', 'Simulez un investissement en location meublée : effort d\'épargne, rendement et fiscalité à l\'amortissement.'),
  r('/simulateur-rendement', 'Simulateur de rendement locatif', 'Comparez le rendement brut, net de charges et net de fiscalité de votre investissement locatif.'),
  r('/calculateur', 'Calculateur fiscal', 'Estimez l\'avantage fiscal de votre investissement immobilier selon votre tranche marginale d\'imposition.'),
  r('/lmnp', 'LMNP : location meublée non professionnelle', 'Le statut LMNP : amortissement, régime BIC, micro-BIC ou réel, et choix de la gestion locative.'),
  r('/lmnp-gere', 'LMNP en résidence gérée', 'Investir en LMNP en résidence gérée : résidences seniors, étudiantes, tourisme et affaires.'),
  r('/deficit-foncier', 'Déficit foncier', 'Le déficit foncier : imputation des travaux sur le revenu global jusqu\'à 10 700 € par an et report sur 10 ans.'),
  r('/nue-propriete', 'Nue-propriété', 'Investir en nue-propriété : décote à l\'achat, aucune gestion, récupération de la pleine propriété au terme du démembrement.'),
  r('/loi-malraux', 'Loi Malraux', 'La loi Malraux : réduction d\'impôt pour la restauration d\'immeubles en secteur protégé.'),
  r('/monuments-historiques', 'Monuments historiques', 'Le dispositif Monuments historiques : déduction des travaux de restauration d\'un immeuble classé ou inscrit.'),
  r('/loi-denormandie', 'Loi Denormandie', 'La loi Denormandie : réduction d\'impôt pour la rénovation de logements anciens dans les villes éligibles.'),
  r('/loi-jeanbrun', 'Loi Jeanbrun', 'La loi Jeanbrun pour investir dans le neuf : mécanisme, profil investisseur et accompagnement VIVEO.'),
  r('/retraite', 'Préparer ma retraite', 'Estimez votre future retraite et préparez un complément de revenus grâce à l\'immobilier.'),
  r('/etudes-enfants', 'Financer les études de vos enfants', 'Anticipez le financement des études de vos enfants grâce à un investissement immobilier.'),
  r('/parrainage', 'Parrainage', 'Recommandez VIVEO Patrimoine à vos proches grâce au programme de parrainage.'),
  r('/blog', 'Blog immobilier neuf', 'Conseils, analyses et actualités sur l\'investissement immobilier neuf.'),
  r('/blog/:slug', 'Article', 'Article du blog VIVEO Patrimoine sur l\'immobilier neuf.'),
  r('/rdv-decouverte', 'Rendez-vous découverte', 'Réservez un rendez-vous découverte de 45 minutes en visio, gratuit et sans engagement.'),
  r('/diagnostic', 'Diagnostic patrimonial gratuit', 'Répondez à 5 questions pour identifier les dispositifs immobiliers adaptés à votre situation.'),
  r('/mentions-legales', 'Mentions légales', 'Mentions légales du site VIVEO Patrimoine : éditeur, hébergement, propriété intellectuelle, données personnelles.'),
  r('/politique-de-confidentialite', 'Politique de confidentialité', 'Comment VIVEO Patrimoine collecte, utilise et protège vos données personnelles, et comment exercer vos droits.'),
  r('/demo-espace-client', 'Démo de l\'espace client', 'Découvrez l\'espace client VIVEO Patrimoine.', false),
  r('/newsletter', 'Newsletter', 'Inscription à la newsletter VIVEO Patrimoine.', false),
  r('/avis', 'Avis', 'Avis clients VIVEO Patrimoine.', false),
  r('/souscrire', 'Souscrire', 'Souscription.', false),
  r('/bienvenue', 'Bienvenue', 'Bienvenue.', false),
  r('/widget/chatbot', 'Widget assistant', 'Widget.', false),
  r('/widget/diagnostic', 'Widget diagnostic', 'Widget.', false),
  r('/widget/contact', 'Widget contact', 'Widget.', false),
  r('/widget/ptz', 'Widget PTZ', 'Widget.', false),
]

export const NOT_FOUND = { path: null, title: 'Page introuvable' + S, description: 'Cette page n\'existe pas ou a été déplacée.', index: false, sitemap: false }

const toRegex = p => new RegExp('^' + p.replace(/:[^/]+/g, '[^/]+') + '$')
const MATCHERS = ROUTES.map(route => [toRegex(route.path), route])

export function normalizePath(pathname) {
  const p = (pathname || '/').split(/[?#]/)[0]
  return p.length > 1 ? p.replace(/\/+$/, '') : '/'
}

export function findRoute(pathname) {
  const p = normalizePath(pathname)
  const hit = MATCHERS.find(([re]) => re.test(p))
  return hit ? hit[1] : null
}
