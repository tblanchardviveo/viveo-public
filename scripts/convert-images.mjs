// Rapatrie les images du WordPress temporaire et convertit public/images en WebP.
// Usage unique : node scripts/convert-images.mjs
import sharp from 'sharp'
import { readFileSync, writeFileSync, readdirSync, mkdirSync, unlinkSync, existsSync } from 'node:fs'
import { join, basename, extname } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const IMAGES = join(root, 'public/images')
const toWebp = (input, out) => sharp(input).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out)
const list = (dir, exts) => readdirSync(join(root, dir), { recursive: true }).map(f => join(dir, f)).filter(f => exts.some(e => f.endsWith(e)))
const sources = [...list('src', ['.js', '.jsx']), ...list('public', ['.html'])]

// 1. Images WordPress → public/images/wp/<nom>.webp
mkdirSync(join(IMAGES, 'wp'), { recursive: true })
const WP_RE = /\$\{WP\}(\/wp-content\/uploads\/[^`"' )]+\.(?:png|jpe?g))/g
const WP_HOST = 'https://viveopromotion-t3jrcqwfw3.live-website.com'
// Images déjà supprimées du WordPress (404) : remplacées par une image du dépôt.
const MISSING = { '/wp-content/uploads/2025/01/salon-design-lumineux.jpg': '/images/appartement-terrasse.webp' }
for (const f of list('src', ['.js', '.jsx'])) {
  let code = readFileSync(join(root, f), 'utf8')
  const refs = [...new Set([...code.matchAll(WP_RE)].map(m => m[1]))]
  if (!refs.length && !/const WP = '[^']*live-website\.com'/.test(code)) continue
  for (const ref of refs) {
    const name = basename(ref, extname(ref)) + '.webp'
    const out = join(IMAGES, 'wp', name)
    if (MISSING[ref]) { code = code.split('${WP}' + ref).join(MISSING[ref]); continue }
    if (!existsSync(out)) {
      const res = await fetch(WP_HOST + ref)
      if (!res.ok) throw new Error(`${ref} : HTTP ${res.status}`)
      await toWebp(Buffer.from(await res.arrayBuffer()), out)
      console.log('↓', ref, '→', `/images/wp/${name}`)
    }
    code = code.split('${WP}' + ref).join(`/images/wp/${name}`)
  }
  if (!/\bWP\b/.test(code.replace(/const WP = '[^']*'\n?/, ''))) code = code.replace(/const WP = '[^']*live-website\.com'\n?/, '')
  writeFileSync(join(root, f), code)
}

// 2. PNG/JPEG locaux → WebP, références mises à jour, originaux supprimés (restent dans l'historique Git).
for (const file of readdirSync(IMAGES).filter(f => /\.(png|jpe?g)$/i.test(f))) {
  const webp = file.replace(/\.(png|jpe?g)$/i, '.webp')
  await toWebp(join(IMAGES, file), join(IMAGES, webp))
  for (const f of sources) {
    const code = readFileSync(join(root, f), 'utf8')
    if (code.includes(`/images/${file}`)) writeFileSync(join(root, f), code.split(`/images/${file}`).join(`/images/${webp}`))
  }
  unlinkSync(join(IMAGES, file))
  console.log('✓', file, '→', webp)
}
