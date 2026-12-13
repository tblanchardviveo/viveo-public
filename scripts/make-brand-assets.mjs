// Génère l'image de partage (og-image.jpg) et les favicons dans public/. Lancer : node scripts/make-brand-assets.mjs
import sharp from 'sharp'
import { writeFileSync } from 'node:fs'

const NAVY = '#111C33', BRONZE = '#A67C52', BRONZE_LIGHT = '#C4976A', CREAM = '#F7F5F1'
const out = f => new URL(`../public/${f}`, import.meta.url).pathname

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${NAVY}"/>
  <rect x="80" y="80" width="1040" height="470" fill="none" stroke="${BRONZE}" stroke-opacity="0.35"/>
  <text x="600" y="300" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-size="120" fill="#FFFFFF">VIVEO</text>
  <text x="600" y="368" text-anchor="middle" font-family="Raleway, Helvetica, Arial, sans-serif" font-size="30" letter-spacing="14" fill="${BRONZE}">PATRIMOINE</text>
  <line x1="560" y1="410" x2="640" y2="410" stroke="${BRONZE}" stroke-width="2"/>
  <text x="600" y="470" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-style="italic" font-size="38" fill="${BRONZE_LIGHT}">L'immobilier, l'esprit libre.</text>
  <text x="600" y="590" text-anchor="middle" font-family="Raleway, Helvetica, Arial, sans-serif" font-size="22" letter-spacing="3" fill="${CREAM}" fill-opacity="0.55">www.viveo-patrimoine.fr</text>
</svg>`

const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="${NAVY}"/>
  <path d="M16 16 L32 50 L48 16" fill="none" stroke="${BRONZE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`

await sharp(Buffer.from(og)).jpeg({ quality: 88 }).toFile(out('og-image.jpg'))
writeFileSync(out('favicon.svg'), icon)
await sharp(Buffer.from(icon)).resize(32, 32).png().toFile(out('favicon-32.png'))
await sharp(Buffer.from(icon)).resize(180, 180).png().toFile(out('apple-touch-icon.png'))
// favicon.ico : conteneur ICO avec images PNG 16, 32 et 48 px (format accepté par tous les navigateurs actuels).
const pngs = await Promise.all([16, 32, 48].map(s => sharp(Buffer.from(icon)).resize(s, s).png().toBuffer().then(buf => ({ s, buf }))))
const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4)
let offset = 6 + 16 * pngs.length
const entries = pngs.map(({ s, buf }) => {
  const e = Buffer.alloc(16)
  e[0] = s; e[1] = s; e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12)
  offset += buf.length
  return e
})
writeFileSync(out('favicon.ico'), Buffer.concat([header, ...entries, ...pngs.map(p => p.buf)]))
console.log('✓ og-image.jpg, favicon.svg, favicon-32.png, apple-touch-icon.png, favicon.ico')
