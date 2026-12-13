// Consentement cookies (CNIL) : Google Analytics n'est chargé qu'après « Tout accepter ».
const KEY = 'viveo-consent'
const GA_ID = 'G-NJKN70F5R8'
const MAX_AGE_MS = 182 * 24 * 3600 * 1000 // choix conservé 6 mois, puis redemandé

export function getConsent(now = Date.now()) {
  try {
    const c = JSON.parse(localStorage.getItem(KEY))
    if (!c || typeof c.analytics !== 'boolean' || now - Date.parse(c.date) > MAX_AGE_MS) return null
    return c
  } catch { return null }
}

export function setConsent(analytics) {
  localStorage.setItem(KEY, JSON.stringify({ analytics, date: new Date().toISOString() }))
  if (analytics) loadAnalytics()
  else disableAnalytics()
  window.dispatchEvent(new Event('viveo:consent-change'))
}

let loaded = false
export function loadAnalytics() {
  if (loaded) return
  loaded = true
  window[`ga-disable-${GA_ID}`] = false
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

function disableAnalytics() {
  window[`ga-disable-${GA_ID}`] = true
  // Supprime les cookies _ga éventuellement déposés avant le retrait.
  const host = typeof location !== 'undefined' ? location.hostname : ''
  for (const c of String(document.cookie).split(';')) {
    const name = c.split('=')[0].trim()
    if (!name.startsWith('_ga')) continue
    for (const d of ['', host, '.' + host.replace(/^www\./, '')])
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? '; domain=' + d : ''}`
  }
}

export function openConsent() { window.dispatchEvent(new Event('viveo:consent-open')) }

export function initConsent() { if (getConsent()?.analytics) loadAnalytics() }
