import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const v = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
const redirect = src => v.redirects.find(r => r.source === src)

test('URL propres sans .html ni barre finale', () => {
  assert.equal(v.cleanUrls, true)
  assert.equal(v.trailingSlash, false)
})

test('plus de renvoi universel vers index.html (sinon pas de vraie 404)', () => {
  assert.ok(!v.rewrites.some(r => r.source === '/(.*)'))
})

test('repli des fiches et articles vers la coquille', () => {
  for (const src of ['/programmes/:id', '/blog/:slug'])
    assert.equal(v.rewrites.find(r => r.source === src)?.destination, '/_shell.html', src)
})

test('les réécritures client et admin sont conservées', () => {
  for (const src of ['/app/assets/:path*', '/app/:path*', '/pilotage/:path*']) assert.ok(v.rewrites.some(r => r.source === src), src)
  assert.ok(redirect('/partenaire'))
})

test('URL en double unifiées par redirection permanente', () => {
  assert.deepEqual([redirect('/programmes-neufs')?.destination, redirect('/programmes-neufs')?.permanent], ['/programmes', true])
  assert.deepEqual([redirect('/programmes-neufs/:id')?.destination, redirect('/programmes-neufs/:id')?.permanent], ['/programmes/:id', true])
  assert.equal(redirect('/programme/:slug')?.permanent, true)
})

test('domaine sans www redirigé en permanent vers www', () => {
  const r = v.redirects.find(r => r.has?.some(h => h.type === 'host' && h.value === 'viveo-patrimoine.fr'))
  assert.equal(r?.destination, 'https://www.viveo-patrimoine.fr/:path*')
  assert.equal(r?.permanent, true)
})

test('noindex par en-tête sur souscrire, bienvenue, widgets, fiches et prototypes', () => {
  const noindex = v.headers.filter(h => h.headers.some(x => x.key === 'X-Robots-Tag' && /noindex/.test(x.value))).map(h => h.source)
  for (const src of ['/souscrire', '/bienvenue', '/widget/:path*', '/programmes/:id']) assert.ok(noindex.includes(src), src)
  assert.ok(noindex.some(s => s.includes('homepage-preview') && s.includes('-viveo')), 'prototypes')
})
