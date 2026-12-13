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
