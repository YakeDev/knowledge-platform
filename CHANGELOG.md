# Changelog

Toutes les modifications notables de YAKEDEV sont documentées ici. Le projet adopte le versionnement sémantique (SemVer).

## [1.2.0] — Audience Analytics — 2026-12-04

### Nouveautés
- Vercel Web Analytics sur les pages publiques de production : visiteurs, pages vues, pays, sources de trafic et appareils, sous réserve des données collectées par le fournisseur.
- Accès au tableau de bord Vercel depuis le Studio authentifié.
- Exclusion des routes Studio et API ; suppression des paramètres et fragments des URL envoyées.
- Notice de confidentialité, guide d'administration et tests unitaires du filtrage.
- Correction de synchronisation du test de réduction des animations Neural Core.
- Tri des publications par instant de publication UTC, y compris les articles du même jour ; métadonnées historiques vérifiées dans les PR #11, #18 et #20, tests de non-régression accueil, bibliothèque et RSS.
- Publications et améliorations éditoriales intégrées depuis la version 1.1.0.

### Validation
- PR #22 : Quality checks et Release audit réussis (runs 47271036673 et 47271036682).
- Déploiement de production du commit d'intégration 5058eba READY ; script Analytics accessible (HTTP 200).
- Lighthouse avant déploiement Analytics : performance mobile accueil 83, bibliothèque 99, article 98 ; desktop 100 pour les trois pages. Accessibilité bibliothèque 98, autres pages 100 ; bonnes pratiques et SEO 100. Mesures de laboratoire, pas des garanties terrain.

### Limites
- Activation Hobby confirmée par le propriétaire ; réception des premiers événements dans le tableau de bord à vérifier. Le filtrage des robots et la mesure des visiteurs restent approximatifs.
- Le Studio fournit un lien vers Vercel, pas un tableau de bord de statistiques embarqué.
- Aucun abonnement supplémentaire ni base de données dédiée.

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
