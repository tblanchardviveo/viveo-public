import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation, Navigate, useParams } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import ChatbotWidget from './components/ChatbotWidget'
import { REGLAGES } from './lib/reglages'
import FloatingDiagnostic from './components/FloatingDiagnostic'
import { useSeo } from './seo/useSeo'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ConsentBanner from './consent/ConsentBanner'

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
const NotFound = lazy(() => import('./pages/NotFound'))

function RedirectPNId() { const { id } = useParams(); return <Navigate to={`/programmes/${id}`} replace /> }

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
            <Route path="/widget/chatbot" element={REGLAGES.assistantIA ? <WidgetChatbot /> : null} />
            <Route path="/widget/diagnostic" element={<WidgetDiagnostic />} />
            <Route path="/widget/contact" element={<WidgetContact />} />
            <Route path="/widget/ptz" element={<WidgetPtz />} />
            <Route path="/souscrire" element={<Souscrire />} />
            <Route path="/bienvenue" element={<Bienvenue />} />
            <Route path="/programmes-neufs" element={<Navigate to="/programmes" replace />} />
            <Route path="/programmes-neufs/:id" element={<RedirectPNId />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!isWidget && <Footer />}
      {!isWidget && <FloatingDiagnostic />}
      {!isWidget && REGLAGES.assistantIA && <ChatbotWidget />}
      {!isWidget && <ConsentBanner />}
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
