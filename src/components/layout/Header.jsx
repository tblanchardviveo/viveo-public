import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

// Menu principal. Le lien vers l'offre d'abonnement a été retiré du menu (page conservée, non indexée).
export default function Header() {
  const linkStyle = {
    fontFamily: "'Raleway', sans-serif",
    fontSize: 10, color: 'rgba(255,255,255,0.6)',
    letterSpacing: '0.05em', textTransform: 'uppercase',
    fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s'
  }
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return (
    <>
      <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'var(--navy-deep)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)', height: 72 }}>
        <div style={{ width: '100%', padding: '0 32px', display: 'flex', alignItems: 'center', height: '100%', boxSizing: 'border-box', gap: 0 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'baseline', gap: 0, textDecoration: 'none' }}>
            <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, color: '#fff', fontWeight: 400 }}>VIVEO</span>
            <span style={{ color: 'var(--bronze)', margin: '0 4px', fontSize: 16 }}>{"·"}</span>
            <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--bronze)', fontWeight: 500 }}>Patrimoine</span>
          </Link>
          <nav style={{ display: 'flex', alignItems: 'center', gap: 20, flex: 1, marginLeft: 24 }}>
            <Link to="/programmes" style={linkStyle} onMouseEnter={e => e.target.style.color='#C4976A'} onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.6)'}>Programmes</Link>
            <Link to="/se-loger" style={linkStyle} className="nav-hide-mobile" onMouseEnter={e => e.target.style.color='#C4976A'} onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.6)'}>Se Loger</Link>
            <Link to="/investir" style={linkStyle} className="nav-hide-mobile" onMouseEnter={e => e.target.style.color='#C4976A'} onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.6)'}>Investir</Link>
            <Link to="/approche-viveo" style={linkStyle} className="nav-hide-mobile" onMouseEnter={e => e.target.style.color='#C4976A'} onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.6)'}>Notre Approche</Link><Link to="/financement" style={linkStyle} className="nav-hide-mobile" onMouseEnter={e => e.target.style.color='#C4976A'} onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.6)'}>Financement</Link><Link to="/simulateurs" style={{ ...linkStyle, color: "#A67C52", fontWeight: 600 }} className="nav-hide-mobile" onMouseEnter={e => e.target.style.color="#fff"} onMouseLeave={e => e.target.style.color="#A67C52"}>Simulateurs</Link><Link to="/blog" style={linkStyle} className="nav-hide-mobile" onMouseEnter={e => e.target.style.color='#C4976A'} onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.6)'}>Blog</Link><Link to="/diagnostic" style={{ ...linkStyle, color: '#C4976A', fontWeight: 600 }} className="nav-hide-mobile" onMouseEnter={e => e.target.style.color='#fff'} onMouseLeave={e => e.target.style.color='#C4976A'}>Diagnostic gratuit</Link>
            <a href="/partenaire" className="nav-hide-mobile" style={{ marginLeft: 'auto', padding: '7px 12px', borderRadius: 20, fontSize: 10, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', border: '1px solid #A67C52', color: '#A67C52', background: 'transparent', textDecoration: 'none', whiteSpace: 'nowrap' }}>Espace partenaire</a>
            <a href={'/rdv-decouverte'} target="_blank" rel="noopener noreferrer" className="nav-hide-mobile" style={{ background: 'linear-gradient(135deg, #A67C52 0%, #C4976A 100%)', color: '#fff', borderRadius: 2, padding: '8px 14px', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', fontFamily: "'Raleway', sans-serif", textDecoration: 'none', transition: 'all 0.3s var(--ease)' }}>{"Prendre RDV →"}</a>
            {isMobile && <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, marginLeft: 8, display: 'flex', alignItems: 'center' }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A67C52" strokeWidth="2" strokeLinecap="round">{menuOpen ? <><line x1="6" y1="6" x2="18" y2="18"/><line x1="6" y1="18" x2="18" y2="6"/></> : <><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></>}</svg></button>}
          </nav>
        </div>
      </header>
      {isMobile && menuOpen && (
        <div style={{ position: 'fixed', top: 72, left: 0, right: 0, background: 'var(--navy-deep)', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '16px 24px', zIndex: 99, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Link to="/programmes" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, fontSize: 13, color: '#fff' }}>Programmes</Link>
          <Link to="/se-loger" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, fontSize: 13, color: '#fff' }}>Se Loger</Link>
          <Link to="/investir" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, fontSize: 13, color: '#fff' }}>Investir</Link>
          <Link to="/approche-viveo" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, fontSize: 13, color: '#fff' }}>Notre Approche</Link>
          <Link to="/financement" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, fontSize: 13, color: '#fff' }}>Financement</Link>
          <Link to="/international" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, fontSize: 13, color: '#fff' }}>International</Link><Link to="/blog" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, fontSize: 13, color: '#fff' }}>Blog</Link><Link to="/parrainage" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, fontSize: 13, color: '#fff' }}>Parrainage</Link><Link to="/simulateurs" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, fontSize: 13, color: '#fff' }}>Simulateurs</Link><Link to="/diagnostic" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, fontSize: 13, color: '#C4976A', fontWeight: 600 }}>Diagnostic gratuit</Link>
        </div>
      )}
    </>
  )
}
