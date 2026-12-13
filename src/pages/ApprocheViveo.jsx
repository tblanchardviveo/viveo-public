import HeroApproche from '../components/approche/HeroApproche'
import ManifestoApproche from '../components/approche/ManifestoApproche'
// import StatsApproche from '../components/approche/StatsApproche' (bloc masqué, voir plus bas)
import ProcessApproche from '../components/approche/ProcessApproche'
import EquipeApproche from '../components/approche/EquipeApproche'
import EngagementsApproche from '../components/approche/EngagementsApproche'
import CTAApproche from '../components/approche/CTAApproche'

export default function ApprocheViveo() {
  return (
    <>
      <HeroApproche />
      <ManifestoApproche />
      {/* Bloc de chiffres (clients, satisfaction, patrimoine géré) masqué en attendant validation des chiffres : <StatsApproche /> */}
      <ProcessApproche />
      <EquipeApproche />
      <EngagementsApproche />
      <CTAApproche />
    </>
  )
}
