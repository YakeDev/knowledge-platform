# Changelog

Toutes les modifications notables de YAKEDEV sont documentées ici. Le projet adopte le versionnement sémantique (SemVer).

## [1.1.0] — Motion — 2026-12-02

### Nouveautés
- Neural Core : réseau sphérique génératif, rotation autonome, interaction souris/stylet et tactile, retour progressif de 1,8 s avec easing sinusoïdal.
- Motion Design System sans dépendance externe : transitions, micro-interactions, révélations et compteurs, spotlight sur les cartes et navigation mobile animée.
- Lecture : barre de progression, sommaire actif et confirmation de copie du code.
- Knowledge Graph : mise en évidence des relations, zoom et transitions des nœuds.
- Learning Paths : progression locale animée ; Research Lab, Resource Library et Editorial Studio : retours visuels et transitions.
- Respect de la préférence de réduction du mouvement, navigation sans JavaScript, défilement tactile et documentation du système.

### Validation
- Quality checks et Release audit réussis sur la PR #15 (runs 46741051144 et 46741051181) : 72 configurations navigateur, aucune erreur signalée, tests d'interaction souris et tactile réussis.
- Nouvelle validation sur le commit de livraison avec npm ci, audit, TypeScript, tests, contrôle éditorial et compilation.
- Les mesures Lighthouse précédentes visaient Genesis ; les performances propres à Motion restent à mesurer après mise en production. Les résultats de laboratoire ne sont pas des garanties terrain.

### Compatibilité
Aucun changement d'API ni de format éditorial ; aucune dépendance supplémentaire.

## [1.0.0] — Genesis — 2026-12-01

Première version stable de la bibliothèque publique de connaissances YAKEDEV.

### Fonctionnalités
- Bibliothèque d'articles, recherche, filtres thématiques, niveaux et tags.
- Knowledge Graph, Learning Paths, Research Lab et Resource Library.
- Articles Markdown avec sommaire, coloration syntaxique, références et transparence éditoriale.
- Editorial Studio : authentification GitHub, brouillons, prévisualisation, publication et archivage.
- Interface responsive, navigation mobile, thèmes clair et sombre, RSS, sitemap et métadonnées SEO.
- Documentation technique, guide d'administration et contrôles CI de qualité et d'audit.

### Qualité
- Les contrôles Quality checks et Release audit de la correction de navigation mobile ont réussi (runs 46729686983 et 46729686509).
- L'audit des dépendances résolues sur ce run n'a signalé aucune vulnérabilité.
- Les résultats Lighthouse sont des mesures de laboratoire ; ils ne garantissent pas les performances terrain.

### Périmètre
Neural Core reste une évolution distincte (PR #15), non incluse dans cette version.
