# YAKEDEV — Experience & Studio 2.0

## Direction
Conserver le graphite, le lime, Inter/Geist et les couleurs sémantiques existantes. Pas de changement de stack, de contenu ou d'authentification. Espacements 4–8–12–16–24–32–48, formes sobres, hiérarchie typographique et surfaces cohérentes. Les statuts associent libellé et couleur. Pas de règles de psychologie des couleurs universelles présumées.

## Décisions d'ergonomie
- Gestalt : proximité et région commune des filtres, propriétés, statistiques ; similarité des cartes et contrôles ; continuité de la lecture.
- Hick-Hyman : navigation par tâches, rédaction distincte de la liste ; éviter les options concurrentes inutiles.
- Jakob : conventions de navigation, liste filtrable et éditeur Markdown familier.
- Fitts : cibles principales de 44 px, action de soumission accessible dans la barre de l'éditeur sur grand écran.
- Norman : signifiants explicites, feedback de soumission et d'erreur, contraintes de validation, confirmation de perte de modifications.
- Nielsen : reconnaissance plutôt que mémorisation (titres plutôt que slugs lorsque la révision est vérifiée), visibilité d'état, prévention d'erreur, cohérence.
- Accessibilité : viser WCAG 2.2 AA, navigation clavier, focus visible, mouvement réduit, texte lisible, aucun statut communiqué par la couleur seule. La conformité requiert un audit et n'est pas présumée.

## Couverture
Accueil : dernières publications avant les explorations, Neural Core conservé.
Bibliothèque et ressources : filtres regroupés, cartes et densité harmonisées.
Articles : largeur de lecture, titres, sommaire, liens et rythme vertical.
Graphe : contrôles et panneaux harmonisés, graphe et liste accessible conservés.
Parcours (liste et détail) : cartes, étapes et progression harmonisées.
Lab : filtres, état scientifique, statistiques et principes conservés.
À propos / 404 : titres, lecture et actions cohérents.
Studio : navigation dédiée, compteurs réels, recherche par titre/tag/slug, filtres domaine/statut, tri par date ou titre, éditeur avec propriétés séparées, mode concentration, outils Markdown, compteur de mots, aperçu, protection avant fermeture et feedback de PR. Analytics reste un lien vers Vercel. Les métadonnées de liste sont issues du snapshot local seulement si le SHA Git correspond à main ; sinon elles restent explicitement inconnues. Pas de sauvegarde persistante de brouillons privés, pas de gestion autonome des médias ou taxonomies. Le workflow PR existant reste obligatoire.

## Validation avant release
CI : typecheck, tests existants, content:check, build, audit dépendances. Visuel : toutes les routes à 360/768/1440 px en clair/sombre, clavier, focus, lisibilité, régression du menu mobile, Neural Core et sommaire. Studio authentifié : lecture, filtres, nouveau brouillon, édition, aperçu, confirmation de perte, soumission PR et absence de publication avant fusion ; conflit SHA et déconnexion. Vérifier Lighthouse mobile/desktop sur preview et production. Ne pas déclarer ces contrôles réussis sans résultat.

## Références
- Nielsen Norman Group, 10 Usability Heuristics: https://www.nngroup.com/articles/ten-usability-heuristics/
- W3C, WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Don Norman, The Design of Everyday Things, revised edition, Basic Books, 2013.
- Jon Yablonski, Laws of UX: https://lawsofux.com/
