import { Link } from 'react-router-dom'
import { openConsent } from '../../consent/consent'

export default function Footer() {
  const fl = { fontFamily: "'Raleway', sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.45)', textDecoration: 'none', display: 'block', marginBottom: 6, transition: 'color 0.2s' }
  const ho = e => e.target.style.color = '#C4976A'
  const hl = e => e.target.style.color = 'rgba(255,255,255,0.45)'
  return (
    <footer style={{ background: 'var(--navy-deep)', padding: '80px 40px 48px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 60 }}>
        <div style={{ flex: '1 1 55%', minWidth: 280 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 0 }}>
            <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, color: '#fff', fontWeight: 400 }}>VIVEO</span>
            <span style={{ color: 'var(--bronze)', margin: '0 8px', fontSize: 20 }}>{"·"}</span>
            <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--bronze)', fontWeight: 500 }}>Patrimoine</span>
          </div>
          <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: 14, color: 'rgba(255,255,255,0.4)', marginTop: 8 }}>{"L'immobilier, l'esprit libre."}</p>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 24, fontFamily: "'Raleway', sans-serif" }}>09 67 16 70 65</p>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.30)', marginTop: 4, fontFamily: "'Raleway', sans-serif" }}>{"3 bis rue du Général de Gaulle, 59253 La Gorgue"}</p>
        </div>
        <div style={{ flex: '1 1 35%', minWidth: 220 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <span style={{ width: 32, height: 1, background: 'var(--bronze)', display: 'block' }} />
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--bronze)', fontFamily: "'Raleway', sans-serif" }}>EXPLORER</span>
          </div>
          <Link to="/lmnp-gere" style={fl} onMouseEnter={ho} onMouseLeave={hl}>LMNP Géré</Link> <Link to="/lmnp" style={fl} onMouseEnter={ho} onMouseLeave={hl}>LMNP</Link> <Link to="/deficit-foncier" style={fl} onMouseEnter={ho} onMouseLeave={hl}>{"Déficit Foncier"}</Link> <Link to="/nue-propriete" style={fl} onMouseEnter={ho} onMouseLeave={hl}>{"Nue-propriété"}</Link> <Link to="/monuments-historiques" style={fl} onMouseEnter={ho} onMouseLeave={hl}>Monuments Historiques</Link> <Link to="/loi-malraux" style={fl} onMouseEnter={ho} onMouseLeave={hl}>Loi Malraux</Link> <Link to="/loi-jeanbrun" style={fl} onMouseEnter={ho} onMouseLeave={hl}>Loi Jeanbrun</Link> <Link to="/loi-denormandie" style={fl} onMouseEnter={ho} onMouseLeave={hl}>Loi Denormandie</Link> <Link to="/se-loger" style={fl} onMouseEnter={ho} onMouseLeave={hl}>Se Loger</Link> <Link to="/financement" style={fl} onMouseEnter={ho} onMouseLeave={hl}>Financement</Link> <Link to="/international" style={fl} onMouseEnter={ho} onMouseLeave={hl}>International</Link> <Link to="/approche-viveo" style={fl} onMouseEnter={ho} onMouseLeave={hl}>Notre Approche</Link> <Link to="/parrainage" style={fl} onMouseEnter={ho} onMouseLeave={hl}>Parrainage</Link> <Link to="/simulateurs" style={fl} onMouseEnter={ho} onMouseLeave={hl}>Simulateurs</Link> <Link to="/retraite" style={fl} onMouseEnter={ho} onMouseLeave={hl}>{"Préparer ma retraite"}</Link> <Link to="/etudes-enfants" style={fl} onMouseEnter={ho} onMouseLeave={hl}>{"Financer les études"}</Link> <Link to="/blog" style={fl} onMouseEnter={ho} onMouseLeave={hl}>Blog</Link>
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: '0 auto', marginTop: 48, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', fontFamily: "'Raleway', sans-serif" }}>{"© 2026 VIVEO Patrimoine"}</span>
        <Link to="/mentions-legales" style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', fontFamily: "'Raleway', sans-serif", textDecoration: 'none' }}>Mentions légales</Link>
        <Link to="/politique-de-confidentialite" style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', fontFamily: "'Raleway', sans-serif", textDecoration: 'none' }}>{"Politique de confidentialité"}</Link>
        <button type="button" onClick={openConsent} style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', fontFamily: "'Raleway', sans-serif", background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>Gérer les cookies</button>

      </div>
    </footer>
  )
}
