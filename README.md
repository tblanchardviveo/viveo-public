# viveo-public
Site vitrine VIVEO Patrimoine - Immobilier neuf

## Assistant IA (chatbot, widget partenaires, analyse fiscale) : en pause

Un seul réglage commande ces trois fonctions : `assistantIA` dans `src/lib/reglages.js` (actuellement `false`).
Tant qu'il vaut `false` :
- la bulle du chatbot n'apparaît pas sur le site ;
- le widget chatbot des partenaires est neutralisé (`/widgets/chatbot.js` ne fait rien, `/widget/chatbot` est vide) ;
- les fiches programmes affichent « Analyse fiscale disponible sur rendez-vous » avec un lien vers `/rdv-decouverte` ;
- `/api/chat` et `/api/analyse-fiscale` répondent `503 Service désactivé` sans jamais appeler Anthropic, même si une clé est présente.

### Réactiver le chatbot, le widget et l'analyse fiscale

1. **Nouvelle clé** : console.anthropic.com → API Keys → Create Key. Ne jamais la coller dans le code ni dans un message.
2. **Plafond de dépense** : console.anthropic.com → Settings → Limits, fixer un plafond mensuel (seul garde-fou absolu sur le coût).
3. **Vercel** (projet viveo-public → Settings → Environment Variables) :
   - `VITE_ANTHROPIC_KEY` ne doit pas exister (une variable `VITE_` est copiée dans le code public) ;
   - `ANTHROPIC_API_KEY` = la nouvelle clé, cochée Production et Preview, option Sensitive.
4. **Code** : sur une nouvelle branche, passer `assistantIA: true` dans `src/lib/reglages.js`, puis `npm test` et `npm run build && npm run check:seo`.
5. **Vérifications sur la préversion** :
   - la bulle du chatbot répond à une question sur le LMNP ;
   - une fiche programme avec dispositifs affiche une analyse fiscale ;
   - une question hors sujet reçoit un refus poli.
6. **Après fusion, sur www** : le widget d'un site partenaire s'ouvre et répond ; la console Anthropic montre une consommation normale les jours suivants.

Protections en place à la réactivation : consignes fixées côté serveur (`src/lib/chatbot.js`), messages limités
(1 000 caractères, 10 derniers envoyés, réponse de 400 jetons), appels acceptés seulement depuis
www.viveo-patrimoine.fr et les préversions Vercel du projet (`src/lib/apiSecurite.js`).
