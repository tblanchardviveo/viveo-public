// Lecture des articles publiés pour le pré-rendu (Node, au moment de la construction).
import { metaFor } from '../src/seo/meta.js'

const clean = v => (typeof v === 'string' ? v.trim().replace(/^["']|["']$/g, '').trim() : '')

// Variables Supabase : noms VITE_ (ceux du site), puis noms sans préfixe en secours.
export function supabaseConfig(env) {
  for (const [u, k] of [['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY'], ['SUPABASE_URL', 'SUPABASE_ANON_KEY']]) {
    const url = clean(env[u]).replace(/\/+$/, ''), key = clean(env[k])
    if (url && key) return { url, key, source: u }
  }
  return null
}

// Même requête que src/pages/Blog.jsx : table articles, toutes les colonnes, publiés, du plus récent au plus ancien.
export const ARTICLES_QUERY = 'articles?select=*&publie=eq.true&order=created_at.desc'

const SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function articlePages(rows) {
  return (rows || []).filter(a => a && SAFE_SLUG.test(a.slug || '')).map(a => {
    const path = `/blog/${a.slug}`
    return { path, sitemap: true, meta: metaFor(path, { title: `${a.meta_title || a.titre} | VIVEO Patrimoine`, description: a.meta_description || a.extrait || undefined }) }
  })
}

// Renvoie { pages, note } ; note = diagnostic court, sans aucune clé.
export async function loadArticles(env) {
  const cfg = supabaseConfig(env)
  if (!cfg) return { pages: [], note: 'articles non chargés : variables Supabase absentes pendant la construction' }
  try {
    const res = await fetch(`${cfg.url}/rest/v1/${ARTICLES_QUERY}`,
      { headers: { apikey: cfg.key, Authorization: `Bearer ${cfg.key}` } })
    if (!res.ok) {
      const detail = (await res.text().catch(() => '')).replace(/\s+/g, ' ').replace(/--/g, '-').slice(0, 160)
      return { pages: [], note: `articles non chargés : Supabase a répondu HTTP ${res.status} ${detail}`.trim() }
    }
    const rows = await res.json()
    const pages = articlePages(rows)
    return { pages, note: `${pages.length} article(s) sur ${rows.length} publié(s), source ${cfg.source}` }
  } catch (e) {
    return { pages: [], note: `articles non chargés : ${e.message}` }
  }
}
