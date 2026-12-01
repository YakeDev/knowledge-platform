# Audit de livraison — 0.9 vers 1.0

## Constats de production (1 décembre 2026)
Déploiement 908e0a01d649eb63dc642e4ef4ac36266895de50 : READY. Requêtes HTTP réelles : accueil, recherche binaire, graph, parcours, lab, ressources, à propos, article, Studio, robots, sitemap et RSS : 200. API articles sans session : 401. L'article est public, canonical correct, sources et transparence visibles, présent dans RSS/sitemap. Studio affiche la connexion GitHub sans session. Historique : PR #9 brouillon puis PR #11 publication avec licence CC BY-NC-SA, fusion et déploiement réussis. Aucun log error/fatal renvoyé par la requête Vercel sur les 30 dernières minutes (pas une garantie d'absence d'erreur). 

## Procédure reproductible
Release audit exécute npm audit production et complet sur les dépendances réellement résolues, archive le lockfile résultant, construit l'application et teste le serveur local avec Chromium (320, 390, 768, 1440 px), les deux thèmes, axe WCAG 2/2.1 A/AA, clavier, recherche, thème, zoom, métadonnées, headers, routes et refus de requêtes anonymes. Lighthouse mesure le site public sur accueil, bibliothèque et article, mobile et desktop ; scores de laboratoire, non des données terrain. Les mesures ne concernent pas la branche PR tant qu'elle n'est pas publiée. Les rapports JSON et captures sont des artefacts CI.

## Critères de livraison
Aucun échec de compilation ni test ; examiner les vulnérabilités et corriger les risques exploitables avant 1.0 ; aucun débordement horizontal global ; examiner toutes les violations axe et réaliser un contrôle clavier/lecteur d'écran manuel ; examiner les six rapports Lighthouse, viser performance >=90, accessibilité/SEO >=95 (objectifs, pas résultats). Tester la connexion/déconnexion réelle avec le propriétaire, et l'archivage sur un brouillon non sensible si nécessaire. Le parcours de publication réel a déjà abouti. Aucun test automatique ne doit utiliser de secret ou modifier les articles de production. La protection de main est volontairement hors périmètre ; les PR et checks restent la règle. Générer et intégrer un lockfile après contrôle de l'audit. La version 1.0 n'est pas déclarée avant revue des résultats.

## Première exécution — 1 décembre 2026
GitHub Actions run 46725966835, production 908e0a01d649eb63dc642e4ef4ac36266895de50. npm audit production et complet : 0 vulnérabilité signalée chacun. HTTP/SEO/API anonyme : succès. Lighthouse :

| Page / appareil | Performance | Accessibilité | Bonnes pratiques | SEO | LCP ms | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Accueil mobile | 92 | 100 | 100 | 100 | 2284 | 0,004 |
| Bibliothèque mobile | 99 | 98 | 100 | 100 | 1810 | 0,001 |
| Article mobile | 99 | 100 | 100 | 100 | 1976 | 0,004 |
| Accueil desktop | 100 | 100 | 100 | 100 | 500 | 0,013 |
| Bibliothèque desktop | 100 | 98 | 100 | 100 | 489 | 0,025 |
| Article desktop | 100 | 100 | 100 | 100 | 496 | 0,008 |

Tous les objectifs Lighthouse sont atteints, mais l'accessibilité de la bibliothèque mérite examen. L'échec du workflow provient de l'installation Chromium Playwright 1.56.1 sur Ubuntu 26.04 ; aucun résultat responsive/axe ne peut en être déduit. Le runner d'audit est fixé à Ubuntu 24.04 pour relancer les contrôles. Les résultats restent des mesures de laboratoire ponctuelles, pas des garanties ni des données terrain.

## Deuxième exécution — 1 décembre 2026
Run 46726680603 : 72 configurations analysées, quatre violations axe `scrollable-region-focusable` sur les blocs de code de l'article à 320 et 390 px, dans les deux thèmes. Aucun débordement horizontal global ni autre échec signalé par ce run. Correction : rendre les zones de code accessibles au clavier, avec nom accessible et focus visible dans le conteneur. Ajout d'un test de défilement horizontal au clavier sur 320 px. Validation de cette correction attendue dans la CI suivante ; aucune règle axe désactivée. npm audit : 0 vulnérabilité signalée ; Lighthouse mobile 97/100 accueil, 100/100 bibliothèque, 99/100 article ; desktop 100/100 en performance sur les trois pages.
