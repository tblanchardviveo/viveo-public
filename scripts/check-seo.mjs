// Contrôle du dossier dist/ après `npm run build`. Lancer : npm run check:seo
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { ROUTES } from '../src/seo/routes.js'
import { metaFor } from '../src/seo/meta.js'
import { SITE_URL } from '../src/seo/site.js'

const DIST = new URL('../dist/', import.meta.url)
const read = f => readFileSync(new URL(f, DIST), 'utf8')
const fileFor = p => (p === '/' ? 'index.html' : p.slice(1) + '.html')
const STATIC = ROUTES.filter(r => !r.path.includes(':'))
const attr = (html, re) => (html.match(re) || [])[1]

test('chaque page statique a son fichier HTML', () => {
  for (const r of STATIC) assert.ok(existsSync(new URL(fileFor(r.path), DIST)), `manque ${fileFor(r.path)}`)
})

test('titre, description, canonique et robots conformes à la table des pages', () => {
  for (const r of STATIC) {
    const html = read(fileFor(r.path)); const m = metaFor(r.path)
    assert.equal(attr(html, /<title>([^<]*)<\/title>/), m.title, r.path)
    assert.equal(attr(html, /<link rel="canonical" href="([^"]*)"/), m.canonical, r.path)
    assert.equal(attr(html, /<meta name="robots" content="([^"]*)"/), m.robots, r.path)
    assert.ok(html.includes(`content="${m.description.replace(/"/g, '&quot;')}"`), `description ${r.path}`)
    assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `une seule canonique ${r.path}`)
  }
})

test('aucune canonique hors domaine www, aucune page autre que l\'accueil ne pointe vers l\'accueil', () => {
  for (const r of STATIC) {
    const c = attr(read(fileFor(r.path)), /<link rel="canonical" href="([^"]*)"/)
    assert.ok(c.startsWith(SITE_URL + '/'), `${r.path} → ${c}`)
    if (r.path !== '/') assert.notEqual(c, SITE_URL + '/', r.path)
  }
})

test('titres uniques parmi les pages indexables', () => {
  const titles = STATIC.filter(r => r.index).map(r => attr(read(fileFor(r.path)), /<title>([^<]*)<\/title>/))
  assert.equal(new Set(titles).size, titles.length)
})

test('sitemap.xml : toutes les pages indexables, aucune page noindex', () => {
  const xml = read('sitemap.xml')
  for (const r of ROUTES.filter(r => r.sitemap)) assert.ok(xml.includes(`<loc>${metaFor(r.path).canonical}</loc>`), r.path)
  for (const r of STATIC.filter(r => !r.index)) assert.ok(!xml.includes(`<loc>${metaFor(r.path).canonical}</loc>`), `noindex dans le sitemap : ${r.path}`)
})

test('robots.txt déclare le sitemap', () => {
  assert.match(read('robots.txt'), /Sitemap: https:\/\/www\.viveo-patrimoine\.fr\/sitemap\.xml/)
})

test('404.html existe et est en noindex', () => {
  const html = read('404.html')
  assert.match(html, /<meta name="robots" content="noindex,follow"/)
  assert.match(html, /Page introuvable/)
})

test('la coquille applicative (repli des fiches et articles) n\'a pas de canonique', () => {
  assert.ok(!/rel="canonical"/.test(read('_shell.html')))
})

test('chaque page contient un JSON-LD valide avec La Gorgue', () => {
  for (const r of STATIC) {
    const raw = attr(read(fileFor(r.path)), /<script type="application\/ld\+json">([^<]*)<\/script>/)
    assert.ok(raw, `JSON-LD absent ${r.path}`)
    assert.equal(JSON.parse(raw).address.addressLocality, 'La Gorgue', r.path)
  }
})

test('image de partage JPEG 1200×630 et favicons présents', () => {
  const og = readFileSync(new URL('og-image.jpg', DIST))
  assert.equal(og[0], 0xff); assert.equal(og[1], 0xd8)
  for (const f of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png']) assert.ok(existsSync(new URL(f, DIST)), f)
  const home = read('index.html')
  assert.match(home, /<link rel="icon" href="\/favicon\.svg" type="image\/svg\+xml"/)
  assert.match(home, /<link rel="apple-touch-icon" href="\/apple-touch-icon\.png"/)
})

test('Google Analytics absent du HTML (chargé seulement après consentement)', () => {
  for (const r of STATIC) assert.ok(!read(fileFor(r.path)).includes('googletagmanager.com'), r.path)
})

test('sitemap.xml indique le nombre d\'articles chargés ou la raison de l\'échec', () => {
  assert.match(read('sitemap.xml'), /<!-- (\d+ article\(s\)|articles non chargés : )[^>]*-->/)
})

test('favicon.ico : fichier ICO valide avec 16, 32 et 48 px, déclaré dans la page', () => {
  const ico = readFileSync(new URL('favicon.ico', DIST))
  assert.deepEqual([...ico.subarray(0, 4)], [0, 0, 1, 0])
  const n = ico.readUInt16LE(4)
  const sizes = Array.from({ length: n }, (_, i) => ico[6 + i * 16] || 256).sort((a, b) => a - b)
  assert.deepEqual(sizes, [16, 32, 48])
  assert.match(read('index.html'), /<link rel="icon" href="\/favicon\.ico" sizes="any"/)
})

test('widget partenaires : script neutralisé tant que l\'assistant IA est désactivé', async () => {
  const { REGLAGES } = await import('../src/lib/reglages.js')
  const js = read('widgets/chatbot.js')
  if (REGLAGES.assistantIA) assert.match(js, /createElement\('iframe'\)/)
  else { assert.doesNotMatch(js, /createElement/); assert.match(js, /désactivé/) }
})
