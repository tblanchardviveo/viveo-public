import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ROUTES, findRoute } from '../src/seo/routes.js'
import { metaFor } from '../src/seo/meta.js'
import { SITE_URL } from '../src/seo/site.js'

test('SITE_URL est le domaine www', () => {
  assert.equal(SITE_URL, 'https://www.viveo-patrimoine.fr')
})

test('chaque page a un titre et une description, titres uniques parmi les pages indexables', () => {
  const seen = new Set()
  for (const r of ROUTES) {
    assert.ok(r.title && r.title.length <= 70, `titre ${r.path}`)
    assert.ok(r.description && r.description.length <= 160, `description ${r.path}`)
    if (r.index) { assert.ok(!seen.has(r.title), `titre en double ${r.title}`); seen.add(r.title) }
  }
})

test('canonique propre à chaque page, en www, sans barre finale', () => {
  assert.equal(metaFor('/').canonical, 'https://www.viveo-patrimoine.fr/')
  assert.equal(metaFor('/lmnp').canonical, 'https://www.viveo-patrimoine.fr/lmnp')
  assert.equal(metaFor('/lmnp/').canonical, 'https://www.viveo-patrimoine.fr/lmnp')
  assert.notEqual(metaFor('/financement').title, metaFor('/lmnp').title)
})

test('pages non indexables : souscrire, widgets, fiches programmes', () => {
  assert.equal(metaFor('/souscrire').robots, 'noindex,follow')
  assert.equal(metaFor('/widget/ptz').robots, 'noindex,follow')
  assert.equal(metaFor('/programmes/abc-123').robots, 'noindex,follow')
  assert.equal(metaFor('/lmnp').robots, 'index,follow')
})

test('les routes dynamiques sont reconnues', () => {
  assert.equal(findRoute('/blog/mon-article').path, '/blog/:slug')
  assert.equal(findRoute('/programmes/xyz').path, '/programmes/:id')
})

test('page inconnue : Page introuvable et noindex', () => {
  const m = metaFor('/nimporte-quoi')
  assert.match(m.title, /Page introuvable/)
  assert.equal(m.robots, 'noindex,follow')
})

test('override (article, fiche) remplace titre et description', () => {
  const m = metaFor('/blog/x', { title: 'Mon article | VIVEO Patrimoine', description: 'Résumé' })
  assert.equal(m.title, 'Mon article | VIVEO Patrimoine')
  assert.equal(m.description, 'Résumé')
  assert.equal(m.canonical, 'https://www.viveo-patrimoine.fr/blog/x')
})
