# YAKEDEV — Direction artistique

Statut : direction validée le 1 décembre 2026. Les maquettes et les composants restent à concevoir.

## Positionnement

**Understand. Build. Explore. Research.**

YAKEDEV est une bibliothèque numérique publique consacrée à l'informatique, à l'ingénierie logicielle et à la recherche en sécurité. L'identité associe la rigueur scientifique à un minimalisme éditorial et technique : sobre, élégante, précise, intemporelle.

## Système visuel

### Palette sombre de référence

| Jeton | Valeur | Usage |
| --- | --- | --- |
| background | #101113 | Fond principal |
| background-deep | #090A0B | Zones secondaires |
| surface | #191B1F | Cartes et blocs |
| border | #2B2E34 | Séparateurs et bordures décoratives |
| text-muted | #A1A7B3 | Texte secondaire |
| text | #F2F4F5 | Texte principal |
| accent | #B9E769 | Signature, liens et états actifs |

Les couleurs neutres dominent l'interface. Le vert lime doit rester un accent, non une décoration omniprésente.

| Jeton sémantique | Valeur sombre |
| --- | --- |
| info | #60A5FA |
| advanced | #A78BFA |
| warning | #FBBF24 |
| danger | #F87171 |
| success | #34D399 |

Les valeurs sont des références pour le thème sombre, pas des garanties de contraste dans toutes les combinaisons. Le thème clair disposera de jetons spécifiques. Tester le contraste WCAG AA, les états de focus et les composants interactifs avant livraison. Ne jamais communiquer un état uniquement par la couleur.

### Typographie

- Titres : Geist.
- Texte éditorial : Inter.
- Code et métadonnées : IBM Plex Mono.
- Prévoir des polices de secours système et limiter le poids des ressources.

### Marque

Logotype typographique **YAKEDEV.**, avec un point dans la couleur signature. Le dessin définitif reste à concevoir. Éviter les clichés graphiques du hacking et les effets décoratifs qui nuisent à la lecture.

## Expérience de lecture

Mode sombre initial, choix clair/sombre accessible et préférence persistante. Mise en page responsive, navigation thématique, recherche, sommaires, code lisible et références. Viser une largeur de lecture d'environ 65 à 75 caractères, à ajuster en fonction des maquettes et des tests. Privilégier les illustrations techniques pertinentes et les animations discrètes ; respecter les préférences de mouvement réduit.

## Validation

La palette, la typographie, le positionnement et la direction générale constituent le socle approuvé. Les maquettes, le thème clair, le logo final et les composants doivent encore faire l'objet de vérifications visuelles et d'accessibilité.

### Navigation responsive
À partir de 1024 px : navigation horizontale. En dessous : en-tête compact, bouton hamburger Lucide (44 × 44 px) et liste verticale de liens. Le menu se replie après sélection et sur Échap ; aucun dialogue bloquant. L'état et la page active sont exposés aux technologies d'assistance.
