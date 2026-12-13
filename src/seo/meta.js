import { SITE_URL } from './site.js'
import { findRoute, normalizePath, NOT_FOUND } from './routes.js'

// Métadonnées d'une page : utilisées par useSeo (navigateur) et prerender (Node).
export function metaFor(pathname, override = {}) {
  const path = normalizePath(pathname)
  const route = findRoute(path) || NOT_FOUND
  const index = override.index ?? route.index
  return {
    title: override.title || route.title,
    description: override.description || route.description,
    canonical: SITE_URL + (path === '/' ? '/' : path),
    robots: index ? 'index,follow' : 'noindex,follow',
  }
}
