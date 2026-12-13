import { useState, useEffect } from 'react'
import { getConsent, setConsent, initConsent } from './consent'

// Bandeau CNIL : refuser est aussi simple qu'accepter, aucun traceur avant le choix.
const S = {
  box: { position: 'fixed', left: 16, right: 16, bottom: 16, zIndex: 1000, maxWidth: 720, margin: '0 auto', background: '#111C33', border: '1px solid rgba(166,124,82,0.35)', borderRadius: 6, padding: '22px 24px 20px', boxShadow: '0 12px 40px rgba(0,0,0,0.35)', fontFamily: "'Raleway', sans-serif" },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, marginBottom: 10 },
  title: { fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, color: '#fff', margin: 0, fontWeight: 400 },
  skip: { background: 'none', border: 'none', color: 'rgba(255,255,255,0.55)', fontSize: 12, textDecoration: 'underline', cursor: 'pointer', padding: 0, whiteSpace: 'nowrap' },
  text: { fontSize: 13, lineHeight: 1.65, color: 'rgba(255,255,255,0.72)', margin: '0 0 18px' },
  link: { color: '#C4976A' },
  row: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  btn: { flex: '1 1 180px', padding: '11px 18px', borderRadius: 3, border: '1px solid #A67C52', background: 'transparent', color: '#F7F5F1', fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' },
}

export default function ConsentBanner() {
  const [open, setOpen] = useState(() => getConsent() === null)

  useEffect(() => {
    initConsent()
    const onOpen = () => setOpen(true)
    window.addEventListener('viveo:consent-open', onOpen)
    return () => window.removeEventListener('viveo:consent-open', onOpen)
  }, [])

  if (!open) return null
  const choose = analytics => { setConsent(analytics); setOpen(false) }

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="consent-title" style={S.box}>
      <div style={S.top}>
        <h2 id="consent-title" style={S.title}>Vos choix en matière de cookies</h2>
        <button type="button" style={S.skip} onClick={() => choose(false)}>Continuer sans accepter</button>
      </div>
      <p style={S.text}>
        Avec votre accord, nous utilisons Google Analytics pour mesurer l'audience du site et l'améliorer.
        Aucun cookie de mesure n'est déposé si vous refusez. Vous pouvez changer d'avis à tout moment
        avec le lien « Gérer les cookies » en bas de page.{' '}
        <a href="/politique-de-confidentialite" style={S.link}>Politique de confidentialité</a>
      </p>
      <div style={S.row}>
        <button type="button" style={S.btn} onClick={() => choose(false)}>Tout refuser</button>
        <button type="button" style={S.btn} onClick={() => choose(true)}>Tout accepter</button>
      </div>
    </div>
  )
}
