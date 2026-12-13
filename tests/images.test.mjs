import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
function files(dir, exts) {
  return readdirSync(join(root, dir), { recursive: true }).map(f => join(dir, f)).filter(f => exts.some(e => f.endsWith(e)))
}
const sources = [...files('src', ['.js', '.jsx']), ...files('public', ['.html'])]

test('aucune image servie depuis le domaine WordPress temporaire', () => {
  for (const f of files('src', ['.js', '.jsx'])) assert.ok(!readFileSync(join(root, f), 'utf8').includes('live-website.com'), f)
})

test('chaque image /images/… citée existe dans public/images', () => {
  for (const f of sources) {
    for (const [, ref] of readFileSync(join(root, f), 'utf8').matchAll(/(\/images\/[^`"' )]+\.(?:webp|png|jpe?g))/g))
      assert.ok(existsSync(join(root, 'public', decodeURI(ref))), `${f} → ${ref}`)
  }
})

test('plus de PNG ou JPEG dans public/images, WebP de moins de 400 Ko', () => {
  for (const f of files('public/images', ['.png', '.jpg', '.jpeg'])) assert.fail(`reste ${f}`)
  for (const f of files('public/images', ['.webp'])) assert.ok(statSync(join(root, f)).size < 400_000, `${f} trop lourd`)
})
