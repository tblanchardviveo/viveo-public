import { test, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { REGLAGES } from '../src/lib/reglages.js'
import chat from '../api/chat.js'
import analyse from '../api/analyse-fiscale.js'

const lire = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8')
const WWW = 'https://www.viveo-patrimoine.fr'
function fakeRes() {
  const r = { statusCode: 200, body: null, headers: {} }
  r.status = c => { r.statusCode = c; return r }; r.json = b => { r.body = b; return r }
  r.setHeader = (k, v) => { r.headers[k] = v }; r.end = () => r
  return r
}
afterEach(() => { delete process.env.ANTHROPIC_API_KEY })

test('réglage livré : assistant IA désactivé', () => {
  assert.equal(REGLAGES.assistantIA, false)
})

test('API désactivées : « service désactivé » sans appel Anthropic, même avec une clé', async () => {
  process.env.ANTHROPIC_API_KEY = 'cle-presente'
  let appels = 0; const realFetch = globalThis.fetch; globalThis.fetch = async () => { appels++ }
  try {
    for (const [h, body] of [[chat, { profil: 'site', messages: [{ role: 'user', content: 'Bonjour' }] }],
                             [analyse, { libelle: 'R', ville: 'Agde', fiscalites: ['LMNP/LMP'] }]]) {
      const res = fakeRes(); await h({ method: 'POST', headers: { origin: WWW }, body }, res)
      assert.equal(res.statusCode, 503); assert.deepEqual(res.body, { error: 'Service désactivé' })
    }
  } finally { globalThis.fetch = realFetch }
  assert.equal(appels, 0)
})

test('bulle du chatbot et widget partenaires conditionnés au réglage', () => {
  const app = lire('src/App.jsx')
  assert.match(app, /REGLAGES\.assistantIA && <ChatbotWidget \/>/)
  assert.match(app, /path="\/widget\/chatbot" element=\{REGLAGES\.assistantIA \? <WidgetChatbot \/> : null\}/)
})

test('fiche programme : message de rendez-vous direct, appel à l\'API seulement si le réglage est actif', () => {
  const s = lire('src/components/programmes-neufs/fiche/AnalyseFiscale.jsx')
  assert.match(s, /Analyse fiscale disponible sur rendez-vous/)
  assert.match(s, /href="\/rdv-decouverte"/)
  assert.ok(s.indexOf('if (!REGLAGES.assistantIA) return') > -1 && s.indexOf('if (!REGLAGES.assistantIA) return') < s.indexOf("fetch('/api/analyse-fiscale'"))
})

test('README : marche à suivre pour réactiver', () => {
  const r = lire('README.md')
  for (const m of [/Réactiver le chatbot/, /src\/lib\/reglages\.js/, /ANTHROPIC_API_KEY/, /plafond de dépense/i, /VITE_ANTHROPIC_KEY/]) assert.match(r, m)
})
