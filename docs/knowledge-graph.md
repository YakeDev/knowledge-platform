# Knowledge Graph — version initiale

Le graphe sépare domaines, concepts et publications. Les 13 concepts initiaux constituent une taxonomie éditoriale de navigation, non des articles ou des résultats de recherche. Ils peuvent être non documentés. Les publications sont associées par identifiant stable dans le champ optionnel concepts du front matter.

Relations : appartenance à un domaine, prérequis pédagogique conseillé (direction du prérequis vers le concept), association non directionnelle. Les prérequis ne sont pas exhaustifs. Les liens sont déclarés et révisables, jamais générés automatiquement à partir de suppositions.

Le rendu SVG interactif utilise les jetons de couleur existants, un filtre de domaine, un panneau de détail et une liste de navigation accessible. Pas de base graphe ni de dépendance supplémentaire. Le modèle valide les identifiants, les références et les cycles des prérequis. Les articles non publiés sont exclus par le pipeline de contenu existant.

Limites : disposition déterministe, pas de zoom dynamique, de glisser-déposer ni de calcul automatique de parcours. Vérifier le chevauchement des libellés en navigateur et revoir la disposition à mesure que le corpus augmente.
