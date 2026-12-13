import { SITE_URL, SITE_NAME } from './site.js'

// Données structurées schema.org, reprises des mentions légales. Aucun nom de personne.
export function jsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'FinancialService'],
    name: SITE_NAME,
    legalName: 'VIVEO Conseils & Patrimoine',
    url: SITE_URL + '/',
    logo: SITE_URL + '/apple-touch-icon.png',
    image: SITE_URL + '/og-image.jpg',
    telephone: '+33967167065',
    email: 'contact@viveo-patrimoine.fr',
    address: { '@type': 'PostalAddress', streetAddress: '3 bis rue du Général de Gaulle', postalCode: '59253', addressLocality: 'La Gorgue', addressCountry: 'FR' },
    vatID: 'FR76991869900',
    areaServed: 'FR',
  }
}
