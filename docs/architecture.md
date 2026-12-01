# Architecture initiale

Décision : monolithe Next.js App Router, TypeScript, Tailwind CSS v4, styles à jetons CSS, Markdown versionné dans GitHub. Pas de base de données, de comptes publics ou de service payant nécessaire au socle.

Les métadonnées sont lues depuis les fichiers au niveau serveur ; les pages d'articles sont générées à la compilation. La recherche intégrale s'effectue côté serveur sur les articles publiés, avec pondération du titre, des tags, de la description et du corps. Les filtres sont encodés dans l'URL et le formulaire GET fonctionne sans JavaScript. Aucun service externe ni transfert de l'intégralité du corpus au navigateur. À réévaluer si le corpus devient volumineux.

Les articles sont rendus avec react-markdown et GFM, HTML brut désactivé. Le modèle éditorial est validé à la lecture, les chemins des articles sont contraints. Le site dispose d'en-têtes de sécurité de base ; une politique CSP et les tests de sécurité complets restent à réaliser avant une validation de production.

## Déploiement envisagé

Vercel, projet Next.js, Node.js 22 ou version compatible. Configurer SITE_URL avec l'origine HTTPS du domaine public (ou utiliser VERCEL_PROJECT_PRODUCTION_URL). Les métadonnées, le sitemap et RSS dépendent de cette configuration. Les prévisualisations doivent rester hors index.

## Vérifications

npm install, npm run typecheck, npm test, npm run build. Un lockfile doit être généré et commité avant la livraison stable. Vérifier ensuite navigation, responsive, contraste, rendu Markdown et mode clair/sombre dans un navigateur. Aucun CMS dédié n'est encore installé.
