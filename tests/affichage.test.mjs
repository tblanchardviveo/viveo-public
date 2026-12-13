import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { filtrerFiscalites } from '../src/lib/fiscalites.js'

const code = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8')

test('filtrerFiscalites ne garde que les dispositifs en vigueur', () => {
  assert.deepEqual(filtrerFiscalites(['LMNP/LMP', 'XYZ', 'JEANBRUN']), ['LMNP/LMP', 'JEANBRUN'])
  assert.deepEqual(filtrerFiscalites(['ZONE QPV/ANRU TVA 5,5%', 'LLI TVA 10%', 'DEFICIT FONCIER']), ['ZONE QPV/ANRU TVA 5,5%', 'LLI TVA 10%', 'DEFICIT FONCIER'])
  assert.deepEqual(filtrerFiscalites(['FISCALITE NON DEFINIE']), [])
  assert.deepEqual(filtrerFiscalites(null), [])
  assert.deepEqual(filtrerFiscalites(['LMNP/LMP', 'LMNP/LMP']), ['LMNP/LMP'])
})

test('le filtre est appliqué à la liste des programmes et à la fiche', () => {
  assert.match(code('src/pages/Programmes.jsx'), /filtrerFiscalites\(/)
  assert.match(code('src/pages/FicheProgrammeNeufs.jsx'), /filtrerFiscalites\(/)
})

test('coquilles corrigées', () => {
  assert.doesNotMatch(code('src/pages/Investir.jsx'), /Impûtation|la Durée du démembrement/)
  assert.doesNotMatch(code('src/pages/SeLoger.jsx'), /RT2020/)
  assert.doesNotMatch(code('src/pages/HomePageV3.jsx'), /Decouvrir la demo/)
  assert.match(code('src/pages/HomePageV3.jsx'), /Découvrir la démo/)
})

test('simulateurs : de vrais liens, plus de navigation par bouton', () => {
  const s = code('src/pages/Simulateurs.jsx')
  assert.doesNotMatch(s, /navigate\(|useNavigate/)
  assert.match(s, /<Link\s+to=\{sim\.route\}/)
  assert.match(s, /<Link\s+to="\/rdv-decouverte"/)
})

test('compteurs de l\'accueil : valeur finale affichée sans animation (robots, réduction des animations)', () => {
  const c = code('src/components/home-v3/ChiffresV3.jsx')
  assert.match(c, /useState\(end\)/)
  assert.match(c, /prefers-reduced-motion/)
})

test('bloc de chiffres de « Notre approche » masqué (décision A), composant conservé', () => {
  assert.doesNotMatch(code('src/pages/ApprocheViveo.jsx'), /^\s*<StatsApproche \/>/m)
  assert.ok(code('src/components/approche/StatsApproche.jsx').length > 0)
})

test('nombre de lots et code postal séparés dans le texte de la carte', () => {
  assert.match(code('src/components/home-v3/ProgrammesV3.jsx'), /<\/span>\}\{' '\}\s*\{prog\.code_postal/)
})

test('tableau des lots : étiquettes fiscales filtrées', () => {
  assert.match(code('src/components/programmes-neufs/fiche/TableauLotsFiche.jsx'), /filtrerFiscalites\(/)
})

test('adresse inconnue : route « Page introuvable » dans l\'application', () => {
  assert.match(code('src/App.jsx'), /<Route path="\*" element=\{<NotFound \/>\} \/>/)
  assert.match(code('src/pages/NotFound.jsx'), /Page introuvable/)
})

test('accroche de l\'accueil : « sans frais pour vous »', () => {
  const h = code('src/components/home-v3/HeroV3.jsx')
  assert.match(h, /\{"Un conseil indépendant, sans exclusivité,"\}<br \/>\s*\{"sans frais pour vous\."\}/)
  assert.doesNotMatch(h, /sans conflit d'intérêt/)
})

test('bloc de compteurs : 0 € de frais pour vous, rémunération versée par le promoteur', () => {
  const c = code('src/components/home-v3/ChiffresV3.jsx')
  assert.match(c, /\{"DE FRAIS POUR VOUS"\}/)
  assert.match(c, /\{"rémunération versée par le promoteur"\}/)
  assert.match(c, />0<\/span>\s*<span[^>]*>€<\/span>/)
  assert.doesNotMatch(c, /INDÉPENDANT|aucune exclusivité promoteur|useCounter\(100/)
})
