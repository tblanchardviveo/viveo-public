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
    assert.equal(v.rewrites.find(r => r.source === src)?.destination, '/_shell', src)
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

test('aucune page indexable ne reçoit un en-tête noindex (ex. /approche-viveo)', async () => {
  const { ROUTES } = await import('../src/seo/routes.js')
  const { pathToRegexp } = await import('path-to-regexp')
  const noindex = v.headers.filter(h => h.headers.some(x => /noindex/.test(x.value))).map(h => pathToRegexp(h.source))
  const hit = ROUTES.filter(r => r.index && !r.path.includes(':')).filter(r => noindex.some(re => re.test(r.path))).map(r => r.path)
  assert.deepEqual(hit, [])
})

test('les prototypes sont bien exclus', async () => {
  const { pathToRegexp } = await import('path-to-regexp')
  const res = v.headers.filter(h => h.headers.some(x => /noindex/.test(x.value))).map(h => pathToRegexp(h.source))
  for (const p of ['/lmnp-viveo', '/lmnp-viveo.html', '/homepage-preview.html', '/simulateur-fiscal-viveo']) assert.ok(res.some(re => re.test(p)), p)
})

test('cleanUrls : aucune réécriture vers un fichier .html (Vercel ne le trouve pas et renvoie 404)', () => {
  const cfg = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
  assert.equal(cfg.cleanUrls, true)
  for (const r of cfg.rewrites) assert.doesNotMatch(r.destination, /\.html$/, r.source)
})
