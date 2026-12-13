import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'

// Faux navigateur minimal : localStorage, document, window.
let scripts, store
beforeEach(() => {
  scripts = []; store = new Map()
  globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) }
  globalThis.window = new EventTarget()
  globalThis.document = { cookie: '', createElement: () => ({}), head: { appendChild: s => scripts.push(s) } }
})
const fresh = () => import(`../src/consent/consent.js?v=${Math.random()}`)
const gaScripts = () => scripts.filter(s => String(s.src).includes('googletagmanager.com/gtag/js?id=G-NJKN70F5R8'))

test('aucun choix enregistré : pas de consentement, Analytics non chargé', async () => {
  const c = await fresh()
  assert.equal(c.getConsent(), null)
  c.initConsent()
  assert.equal(gaScripts().length, 0)
})

test('refus : enregistré, Analytics jamais chargé', async () => {
  const c = await fresh()
  c.setConsent(false)
  assert.equal(c.getConsent().analytics, false)
  c.initConsent()
  assert.equal(gaScripts().length, 0)
})

test('acceptation : Analytics chargé une seule fois', async () => {
  const c = await fresh()
  c.setConsent(true)
  c.initConsent(); c.loadAnalytics()
  assert.equal(gaScripts().length, 1)
})

test('choix expiré après 6 mois : redemandé', async () => {
  const c = await fresh()
  c.setConsent(true)
  const sevenMonths = Date.now() + 7 * 31 * 24 * 3600 * 1000
  assert.equal(c.getConsent(sevenMonths), null)
  const fiveMonths = Date.now() + 5 * 30 * 24 * 3600 * 1000
  assert.equal(c.getConsent(fiveMonths).analytics, true)
})

test('retrait après acceptation : Analytics désactivé', async () => {
  const c = await fresh()
  c.setConsent(true); c.setConsent(false)
  assert.equal(window['ga-disable-G-NJKN70F5R8'], true)
})

test('« Gérer les cookies » émet l\'événement d\'ouverture', async () => {
  const c = await fresh()
  let opened = false
  window.addEventListener('viveo:consent-open', () => { opened = true })
  c.openConsent()
  assert.equal(opened, true)
})

test('valeur corrompue dans le stockage : traitée comme absence de choix', async () => {
  store.set('viveo-consent', '{pas du json')
  const c = await fresh()
  assert.equal(c.getConsent(), null)
})
