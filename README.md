# YAKEDEV

**Understand. Build. Explore. Research.**

An open knowledge platform exploring computer science, software engineering, cybersecurity and security research.

Bibliothèque publique de connaissances, documentation technique et carnet de recherche évolutif, principalement en français.

## Développement

Node.js 22+, npm.

```sh
npm install
npm run dev
npm run typecheck
npm test
npm run content:check
npm run build
```

Définir `SITE_URL` sur l'origine publique HTTPS pour les métadonnées, le sitemap et RSS.

## Documentation

- [Direction artistique](docs/design/identity.md)
- [Motion Design System](docs/design/motion.md)
- [Architecture](docs/architecture.md)
- [Flux éditorial](docs/editorial/workflow.md)
- [Knowledge Graph](docs/knowledge-graph.md)
- [Learning Paths](docs/learning-paths.md)
- [Research Lab](docs/research-lab.md)
- [Resource Library](docs/resources.md)
- [Editorial Studio](docs/editorial/studio.md)
- [Guide d’administration](docs/administration.md)
- [Audit de livraison](docs/release-audit.md)
- [Modèle d’article](docs/editorial/article-template.md)

## État

Site déployé sur Vercel. La bibliothèque, le Knowledge Graph et les parcours constituent le socle fonctionnel. Les contenus sont préparés dans GitHub et validés par CI. Le Studio intégré est activé en production via GitHub App ; un brouillon n'apparaît pas sur le site public.

## Licence

Code : [MIT](LICENSE). Les conditions des contenus éditoriaux et de la marque seront précisées séparément avant publication.
