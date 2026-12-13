import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { findRoute } from '../src/seo/routes.js'

const root = new URL('..', import.meta.url).pathname
const src = readdirSync(join(root, 'src'), { recursive: true }).filter(f => /\.(jsx?|mjs)$/.test(f)).map(f => join('src', f))
const code = f => readFileSync(join(root, f), 'utf8')
const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
const redirected = p => vercel.redirects.filter(r => !r.has).some(r => r.source === p || (r.source.endsWith('/:path*') && p.startsWith(r.source.replace('/:path*', ''))))

const LINK_RE = /(?:\bto=|\bhref=|navigate\(|\bslug:\s*|\broute:\s*)\{?\s*['"`](\/[^'"`?#$]*)/g

test('chaque lien interne mène à une page existante, une redirection ou un fichier public', () => {
  const broken = []
  for (const f of src) for (const [, p] of code(f).matchAll(LINK_RE)) {
    if (p === '/' || findRoute(p) || redirected(p) || existsSync(join(root, 'public', p))) continue
    broken.push(`${f} → ${p}`)
  }
  assert.deepEqual(broken, [])
})

test('aucun lien absolu vers le domaine sans www', () => {
  for (const f of src) assert.ok(!/https:\/\/viveo-patrimoine\.fr\//.test(code(f)), f)
})

test('l\'essai gratuit n\'est plus dans le menu, la page /souscrire reste routée', () => {
  const header = code('src/components/layout/Header.jsx')
  assert.ok(!header.includes('/souscrire') && !header.includes('Essai gratuit'))
  assert.match(code('src/App.jsx'), /path="\/souscrire"/)
})

test('pied de page sans caractère parasite après les liens légaux', () => {
  assert.doesNotMatch(code('src/components/layout/Footer.jsx'), /<\/Link>\s*1\s*\n/)
})

test('App, Header et Footer font 150 lignes au plus', () => {
  for (const f of ['src/App.jsx', 'src/components/layout/Header.jsx', 'src/components/layout/Footer.jsx'])
    assert.ok(code(f).split('\n').length <= 150, f)
})

test('widgets, scripts publics et API pointent vers le domaine www', () => {
  const extra = [
    ...readdirSync(join(root, 'public/widgets')).map(f => join('public/widgets', f)),
    ...readdirSync(join(root, 'api')).map(f => join('api', f)),
  ]
  for (const f of extra) assert.ok(!/https:\/\/viveo-patrimoine\.fr/.test(code(f)), f)
  for (const f of src) assert.ok(!/https:\/\/viveo-patrimoine\.fr['"`/]/.test(code(f)), f)
})
