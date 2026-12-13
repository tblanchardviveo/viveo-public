import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { metaFor } from './meta.js'

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) { el = create(); document.head.appendChild(el) }
  el.setAttribute(attr, value)
}
const meta = (key, name) => () => { const m = document.createElement('meta'); m.setAttribute(key, name); return m }

export function applyMeta(m) {
  document.title = m.title
  setTag('meta[name="description"]', meta('name', 'description'), 'content', m.description)
  setTag('meta[name="robots"]', meta('name', 'robots'), 'content', m.robots)
  setTag('link[rel="canonical"]', () => { const l = document.createElement('link'); l.rel = 'canonical'; return l }, 'href', m.canonical)
  setTag('meta[property="og:title"]', meta('property', 'og:title'), 'content', m.title)
  setTag('meta[property="og:description"]', meta('property', 'og:description'), 'content', m.description)
  setTag('meta[property="og:url"]', meta('property', 'og:url'), 'content', m.canonical)
}

// Métadonnées par défaut de la page courante (appelé une fois dans App).
export function useSeo(pathname) {
  useEffect(() => { applyMeta(metaFor(pathname)) }, [pathname])
}

// Pour une page dont le titre dépend de données chargées (article, fiche).
export function usePageMeta(override) {
  const { pathname } = useLocation()
  const key = override ? JSON.stringify(override) : ''
  useEffect(() => { if (override) applyMeta(metaFor(pathname, override)) }, [pathname, key])
}
