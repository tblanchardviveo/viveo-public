import { Link } from 'react-router-dom'

// Affichée pour toute adresse inconnue (le serveur renvoie déjà le statut 404).
export default function NotFound() {
  return (
    <section style={{ background: 'var(--navy-deep)', minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', textAlign: 'center' }}>
      <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#A67C52', margin: '0 0 16px' }}>Erreur 404</p>
      <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 40, fontWeight: 400, color: '#fff', margin: '0 0 16px' }}>Page introuvable</h1>
      <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 15, color: 'rgba(255,255,255,0.6)', margin: '0 0 32px', maxWidth: 480 }}>Cette page n'existe pas ou a été déplacée.</p>
      <Link to="/" style={{ background: 'linear-gradient(135deg, #A67C52 0%, #C4976A 100%)', color: '#fff', padding: '12px 28px', borderRadius: 2, fontFamily: "'Raleway', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none' }}>Retour à l'accueil</Link>
    </section>
  )
}
