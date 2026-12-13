import { useState, useEffect } from 'react'
const S = {
  box:  { background:'linear-gradient(160deg,#0D1627 0%,#111C33 100%)', borderRadius:12, padding:'24px' },
  hd:   { display:'flex', alignItems:'center', gap:12, marginBottom:16 },
  ico:  { width:40, height:40, background:'rgba(166,124,82,.2)', borderRadius:10, display:'flex',
          alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 },
  titl: { fontFamily:'Playfair Display,serif', fontSize:16, color:'#fff', fontWeight:700 },
  sub:  { fontSize:10, color:'rgba(255,255,255,.35)', fontFamily:'Raleway,sans-serif', letterSpacing:'.05em', marginTop:2 },
  spin: { textAlign:'center', padding:'20px 0' },
  dot:  { display:'inline-block', width:6, height:6, borderRadius:'50%', background:'#A67C52',
          animation:'pulse 1.2s ease-in-out infinite', margin:'0 3px' },
  txt:  { fontFamily:'Raleway,sans-serif', fontSize:14, color:'rgba(255,255,255,.78)', lineHeight:1.75 },
  na:   { color:'rgba(255,255,255,.35)', fontFamily:'Raleway,sans-serif', fontSize:13 },
}
const FALLBACK = 'Analyse fiscale disponible sur rendez-vous'
export default function AnalyseFiscale({ prog, fiscalites, prixMin }) {
  const [texte, setTexte] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!prog) return
    if (!fiscalites.length) { setLoading(false); return }
    // Appel via la fonction serveur : la clé Anthropic n'est jamais envoyée au navigateur.
    fetch('/api/analyse-fiscale', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ libelle: prog.libelle, ville: prog.ville, zone_fiscale: prog.zone_fiscale, fiscalites, prixMin }),
    })
    .then(r => (r.ok ? r.json() : null))
    .then(d => { setTexte(d?.texte || FALLBACK); setLoading(false) })
    .catch(() => { setTexte(FALLBACK); setLoading(false) })
  }, [prog?.id])

  return (
    <div style={S.box}>
      <style>{`@keyframes pulse{0%,100%{opacity:.3}50%{opacity:1}}`}</style>
      <div style={S.hd}>
        <div style={S.ico}>✦</div>
        <div>
          <div style={S.titl}>Analyse fiscale VIVEO</div>
          <div style={S.sub}>Généré par Claude AI · À titre indicatif uniquement</div>
        </div>
      </div>
      {loading
        ? <div style={S.spin}><span style={{...S.dot,animationDelay:'0s'}}/><span style={{...S.dot,animationDelay:'.2s'}}/><span style={{...S.dot,animationDelay:'.4s'}}/></div>
        : !fiscalites.length ? <div style={S.na}>Aucun dispositif fiscal renseigné pour ce programme.</div>
        : <div style={S.txt}>{texte}</div>}
    </div>
  )
}
