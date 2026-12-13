import { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation, Navigate, useParams } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import ChatbotWidget from './components/ChatbotWidget'
import FloatingDiagnostic from './components/FloatingDiagnostic'
import { useSeo } from './seo/useSeo'

const Programmes = lazy(() => import('./pages/Programmes'))
const Parrainage = lazy(() => import('./pages/Parrainage'))
const Calculateur = lazy(() => import('./pages/Calculateur'))
const SimulateurPTZ = lazy(() => import('./pages/SimulateurPTZ'))
const SimulateurTVA = lazy(() => import('./pages/SimulateurTVA'))
const SimulateurCredit = lazy(() => import('./pages/SimulateurCredit'))
const SimulateurLMNP = lazy(() => import('./pages/SimulateurLMNP'))
const SimulateurRendement = lazy(() => import('./pages/SimulateurRendement'))
const SimulateurHub = lazy(() => import('./pages/Simulateurs'))
const NewsletterPage = lazy(() => import('./pages/NewsletterPage'))
const AvisPage = lazy(() => import('./pages/AvisPage'))
const HomePageV3 = lazy(() => import('./pages/HomePageV3'))
const SeLoger = lazy(() => import('./pages/SeLoger'))
const Investir = lazy(() => import('./pages/Investir'))
const ApprocheViveo = lazy(() => import('./pages/ApprocheViveo'))
const Financement = lazy(() => import('./pages/Financement'))
const International = lazy(() => import('./pages/International'))
const Lmnp = lazy(() => import('./pages/fiscal/Lmnp'))
const DeficitFoncier = lazy(() => import('./pages/fiscal/DeficitFoncier'))
const NuePropriete = lazy(() => import('./pages/fiscal/NuePropriete'))
const LoiMalraux = lazy(() => import('./pages/fiscal/LoiMalraux'))
const MonumentsHistoriques = lazy(() => import('./pages/fiscal/MonumentsHistoriques'))
const LoiDenormandie = lazy(() => import('./pages/fiscal/LoiDenormandie'))
const LoiJeanbrun = lazy(() => import('./pages/fiscal/LoiJeanbrun'))
const LmnpGere = lazy(() => import('./pages/fiscal/LmnpGere'))
const Retraite = lazy(() => import('./pages/Retraite'))
const EtudesEnfants = lazy(() => import('./pages/EtudesEnfants'))
const MentionsLegales = lazy(() => import('./pages/MentionsLegales'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogArticle = lazy(() => import('./pages/BlogArticle'))
const RdvDecouverte = lazy(() => import('./pages/RdvDecouverte'))
const DemoEspaceClient = lazy(() => import('./pages/DemoEspaceClient'))
const PolitiqueConfidentialite = lazy(() => import('./pages/PolitiqueConfidentialite'))
const DiagnosticWidget = lazy(() => import('./pages/DiagnosticWidget'))
const WidgetChatbot = lazy(() => import('./pages/WidgetChatbot'))
const WidgetDiagnostic = lazy(() => import('./pages/WidgetDiagnostic'))
const WidgetContact = lazy(() => import('./pages/WidgetContact'))
const WidgetPtz = lazy(() => import('./pages/WidgetPtz'))
const Souscrire = lazy(() => import('./pages/Souscrire'))
const Bienvenue = lazy(() => import('./pages/Bienvenue'))
const FicheProgrammeNeufs = lazy(() => import('./pages/FicheProgrammeNeufs'))

const WP = 'https://viveopromotion-t3jrcqwfw3.live-website.com'
function RedirectPNId() { const { id } = useParams(); return <Navigate to={`/programmes/${id}`} replace /> }

function Header() {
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
            <Link to="/souscrire" className="nav-hide-mobile" style={{ marginLeft: 'auto', padding: '7px 12px', borderRadius: 20, fontSize: 10, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', border: '1px solid rgba(196,151,106,0.5)', color: '#C4976A', background: 'transparent', textDecoration: 'none', whiteSpace: 'nowrap' }}>Essai gratuit 14j</Link>
            <a href="https://viveo-patrimoine.fr/partenaire" className="nav-hide-mobile" style={{ padding: '7px 12px', borderRadius: 20, fontSize: 10, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', border: '1px solid #A67C52', color: '#A67C52', background: 'transparent', textDecoration: 'none', whiteSpace: 'nowrap' }}>Espace partenaire</a>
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

function Footer() {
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
        <Link to="/politique-de-confidentialite" style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', fontFamily: "'Raleway', sans-serif", textDecoration: 'none' }}>{"Politique de confidentialité"}</Link>1

      </div>
    </footer>
  )
}

function AppContent() {
  const { pathname } = useLocation()
  useSeo(pathname)
  const isWidget = pathname.startsWith('/widget/') || pathname === '/souscrire' || pathname === '/bienvenue'
  const fallback = isWidget
    ? <div />
    : <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F7F5F0' }}>
        <div style={{ fontFamily: 'Playfair Display,serif', fontSize: 20, color: '#A67C52', letterSpacing: '.06em' }}>VIVEO<span style={{ color: '#111C33' }}>.</span></div>
      </div>

  return (
    <>
      <ScrollToTop />
      {!isWidget && <Header />}
      <main style={isWidget ? {} : { minHeight: '60vh' }}>
        <Suspense fallback={fallback}>
          <Routes>
            <Route path="/" element={<HomePageV3 />} />
            <Route path="/programmes" element={<Programmes />} />
            <Route path="/programme/:slug" element={<Navigate to="/programmes" replace />} />
            <Route path="/programmes/:id" element={<FicheProgrammeNeufs />} />
            <Route path="/parrainage" element={<Parrainage />} />
            <Route path="/calculateur" element={<Calculateur />} />
            <Route path="/simulateur-ptz" element={<SimulateurPTZ />} />
            <Route path="/simulateur-tva" element={<SimulateurTVA />} />
            <Route path="/simulateur-credit" element={<SimulateurCredit />} />
            <Route path="/simulateur-lmnp" element={<SimulateurLMNP />} />
            <Route path="/simulateur-rendement" element={<SimulateurRendement />} />
            <Route path="/simulateurs" element={<SimulateurHub />} />
            <Route path="/newsletter" element={<NewsletterPage />} />
            <Route path="/avis" element={<AvisPage />} />
            <Route path="/se-loger" element={<SeLoger />} />
            <Route path="/investir" element={<Investir />} />
            <Route path="/approche-viveo" element={<ApprocheViveo />} />
            <Route path="/financement" element={<Financement />} />
            <Route path="/international" element={<International />} />
            <Route path="/lmnp" element={<Lmnp />} />
            <Route path="/deficit-foncier" element={<DeficitFoncier />} />
            <Route path="/nue-propriete" element={<NuePropriete />} />
            <Route path="/loi-malraux" element={<LoiMalraux />} />
            <Route path="/monuments-historiques" element={<MonumentsHistoriques />} />
            <Route path="/loi-denormandie" element={<LoiDenormandie />} />
            <Route path="/loi-jeanbrun" element={<LoiJeanbrun />} />
            <Route path="/lmnp-gere" element={<LmnpGere />} />
            <Route path="/retraite" element={<Retraite />} />
            <Route path="/etudes-enfants" element={<EtudesEnfants />} />
            <Route path="/mentions-legales" element={<MentionsLegales />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogArticle />} />
            <Route path="/rdv-decouverte" element={<RdvDecouverte />} />
            <Route path="/demo-espace-client" element={<DemoEspaceClient />} />
            <Route path="/politique-de-confidentialite" element={<PolitiqueConfidentialite />} />
            <Route path="/diagnostic" element={<DiagnosticWidget />} />
            <Route path="/widget/chatbot" element={<WidgetChatbot />} />
            <Route path="/widget/diagnostic" element={<WidgetDiagnostic />} />
            <Route path="/widget/contact" element={<WidgetContact />} />
            <Route path="/widget/ptz" element={<WidgetPtz />} />
            <Route path="/souscrire" element={<Souscrire />} />
            <Route path="/bienvenue" element={<Bienvenue />} />
            <Route path="/programmes-neufs" element={<Navigate to="/programmes" replace />} />
            <Route path="/programmes-neufs/:id" element={<RedirectPNId />} />
          </Routes>
        </Suspense>
      </main>
      {!isWidget && <Footer />}
      {!isWidget && <FloatingDiagnostic />}
      {!isWidget && <ChatbotWidget />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
