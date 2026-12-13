import { test } from 'node:test'
import assert from 'node:assert/strict'
import { jsonLd } from '../src/seo/jsonld.js'

test('données structurées : identité et adresse VIVEO Patrimoine à La Gorgue', () => {
  const d = jsonLd()
  assert.equal(d['@context'], 'https://schema.org')
  assert.deepEqual(d['@type'], ['Organization', 'FinancialService'])
  assert.equal(d.name, 'VIVEO Patrimoine')
  assert.equal(d.legalName, 'VIVEO Conseils & Patrimoine')
  assert.equal(d.url, 'https://www.viveo-patrimoine.fr/')
  assert.equal(d.telephone, '+33967167065')
  assert.deepEqual(d.address, { '@type': 'PostalAddress', streetAddress: '3 bis rue du Général de Gaulle', postalCode: '59253', addressLocality: 'La Gorgue', addressCountry: 'FR' })
  assert.equal(d.vatID, 'FR76991869900')
})

test('pas de nom de personne dans les données publiques', () => {
  const d = jsonLd()
  assert.equal(d.founder, undefined)
  assert.equal(d.employee, undefined)
})
