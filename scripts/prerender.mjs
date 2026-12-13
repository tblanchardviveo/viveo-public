// Après `vite build` : écrit un HTML par page avec ses balises SEO dans le <head>,
// plus sitemap.xml, robots.txt, 404.html et _shell.html (repli des pages dynamiques).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { loadEnv } from 'vite'
import { ROUTES } from '../src/seo/routes.js'
import { metaFor } from '../src/seo/meta.js'
import { SITE_URL, SITE_NAME } from '../src/seo/site.js'
import { jsonLd } from '../src/seo/jsonld.js'

const DIST = new URL('../dist/', import.meta.url)
const template = readFileSync(new URL('index.html', DIST), 'utf8')

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const shortTitle = t => t.replace(/ \| VIVEO Patrimoine$/, '')

function headFor(m) {
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.robots}" />`,
    `<link rel="canonical" href="${m.canonical}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${m.canonical}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd()).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

// drop : balises à retirer (ex. la coquille n'a ni canonique ni robots, la 404 n'a pas de canonique).
function render(m, drop = null) {
  let head = headFor(m)
  if (drop) head = head.split('\n    ').filter(l => !drop.test(l)).join('\n    ')
  const noscript = `<noscript><h1>${esc(shortTitle(m.title))}</h1><p>${esc(m.description)}</p></noscript>`
  return template.replace('<!--seo-->', head).replace('<!--noscript-->', noscript)
}

function write(file, content) {
  const url = new URL(file, DIST)
  mkdirSync(dirname(url.pathname), { recursive: true })
  writeFileSync(url, content)
}

const fileFor = p => (p === '/' ? 'index.html' : p.slice(1) + '.html')
const pages = ROUTES.filter(r => !r.path.includes(':')).map(r => ({ path: r.path, meta: metaFor(r.path), sitemap: r.sitemap }))

// Articles du blog (si les clés Supabase sont disponibles au moment de la construction).
const env = loadEnv('production', process.cwd(), 'VITE_')
if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) {
  try {
    const url = `${env.VITE_SUPABASE_URL}/rest/v1/articles?select=slug,titre,meta_title,meta_description&publie=eq.true`
    const res = await fetch(url, { headers: { apikey: env.VITE_SUPABASE_ANON_KEY, Authorization: `Bearer ${env.VITE_SUPABASE_ANON_KEY}` } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    for (const a of await res.json()) {
      if (!a.slug) continue
      const path = `/blog/${a.slug}`
      const meta = metaFor(path, { title: `${a.meta_title || a.titre} | VIVEO Patrimoine`, description: a.meta_description || undefined })
      pages.push({ path, meta, sitemap: true })
    }
  } catch (e) {
    console.warn(`⚠ prerender : articles du blog non chargés (${e.message}). Ils restent servis par l'application.`)
  }
} else {
  console.warn('⚠ prerender : pas de clés Supabase (.env absent), articles du blog non pré-rendus.')
}

// Les pages SEO d'abord, puis l'accueil (dist/index.html sert de modèle et est réécrit en dernier).
for (const p of pages) write(fileFor(p.path), render(p.meta))
write('_shell.html', render({ ...metaFor('/'), title: SITE_NAME }, /canonical|og:url|name="robots"/))
write('404.html', render(metaFor('/__404__'), /canonical|og:url/))

const today = new Date().toISOString().slice(0, 10)
const urls = pages.filter(p => p.sitemap).map(p => `  <url><loc>${p.meta.canonical}</loc><lastmod>${today}</lastmod></url>`)
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

console.log(`✓ prerender : ${pages.length} pages, sitemap ${urls.length} URL, 404.html, _shell.html`)
