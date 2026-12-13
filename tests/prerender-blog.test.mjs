import { test } from 'node:test'
import assert from 'node:assert/strict'
import { supabaseConfig, articlePages, ARTICLES_QUERY } from '../scripts/blog-source.mjs'

test('configuration Supabase : valeurs nettoyées (espaces, retour à la ligne, barre finale)', () => {
  const c = supabaseConfig({ VITE_SUPABASE_URL: ' https://x.supabase.co/\n', VITE_SUPABASE_ANON_KEY: ' abc \n' })
  assert.deepEqual(c, { url: 'https://x.supabase.co', key: 'abc', source: 'VITE_SUPABASE_URL' })
})

test('configuration Supabase : noms sans préfixe VITE_ acceptés en secours', () => {
  const c = supabaseConfig({ SUPABASE_URL: 'https://y.supabase.co', SUPABASE_ANON_KEY: 'k' })
  assert.equal(c.url, 'https://y.supabase.co'); assert.equal(c.source, 'SUPABASE_URL')
})

test('configuration Supabase : absente ou incomplète → null', () => {
  assert.equal(supabaseConfig({}), null)
  assert.equal(supabaseConfig({ VITE_SUPABASE_URL: 'https://x.supabase.co' }), null)
})

test('articles : seuls les slugs sûrs deviennent des pages', () => {
  const pages = articlePages([
    { slug: 'mon-article-2026', titre: 'Mon article', meta_description: 'Résumé' },
    { slug: '../hack', titre: 'X' }, { slug: 'a"b', titre: 'Y' }, { slug: null, titre: 'Z' },
  ])
  assert.deepEqual(pages.map(p => p.path), ['/blog/mon-article-2026'])
  assert.equal(pages[0].meta.title, 'Mon article | VIVEO Patrimoine')
  assert.equal(pages[0].meta.canonical, 'https://www.viveo-patrimoine.fr/blog/mon-article-2026')
})

test('requête identique à celle de la page Blog (table articles, toutes colonnes, publie = true, tri par date)', () => {
  assert.equal(ARTICLES_QUERY, 'articles?select=*&publie=eq.true&order=created_at.desc')
})

test('description : meta_description, sinon extrait, sinon description par défaut', () => {
  const [a, b, c] = articlePages([
    { slug: 'a', titre: 'A', meta_description: 'Meta' },
    { slug: 'b', titre: 'B', extrait: 'Extrait de B' },
    { slug: 'c', titre: 'C' },
  ])
  assert.equal(a.meta.description, 'Meta')
  assert.equal(b.meta.description, 'Extrait de B')
  assert.match(c.meta.description, /blog VIVEO Patrimoine/)
})
