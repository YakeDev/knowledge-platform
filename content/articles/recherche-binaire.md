---
title: 'La recherche binaire : l''art d''éliminer ce qui ne peut pas être la réponse'
description: >-
  Pourquoi l'ordre des données change le coût d'une recherche, comment
  fonctionne la dichotomie et comment reconnaître les problèmes qui s'y prêtent.
date: '2026-12-01'
topic: computer-science
level: Fondamental
tags:
  - algorithmique
  - recherche binaire
  - complexité
  - CSharp
concepts:
  - algorithms
  - binary-search
  - data-structures
status: published
publishedAt: "2026-12-01T18:57:27Z"
aiAssisted: true
sources:
  - 'https://xlinux.nist.gov/dads/HTML/binarySearch.html'
  - 'https://www.cs.cornell.edu/courses/cs2110/2025fa/lectures/lec05/'
license: CC-BY-NC-SA-4.0
---
Imaginez un dictionnaire de mille pages dont vous devez retrouver un mot. Vous pourriez commencer à la première page, puis tourner les pages une à une. Mais vous ne le feriez probablement pas. L'ordre alphabétique vous donne une information plus précieuse que la liste elle-même : il vous permet de déterminer dans quelle direction chercher.

Ouvrez le dictionnaire au milieu. Si le mot recherché précède les mots de cette page, toute la seconde moitié devient inutile. Recommencez dans la moitié restante. Ce geste familier illustre l'une des idées les plus fécondes de l'algorithmique : **réduire le problème en éliminant ce qui ne peut pas être la solution.**

## Quand l'ordre devient une information

Prenons le tableau trié suivant, avec ses indices commençant à zéro :

```text
Indice :  0   1   2   3   4   5   6
Valeur :  3   8  12  19  25  31  42
```

Nous cherchons la valeur 31.

| Étape | Intervalle d'indices | Milieu | Décision |
| --- | --- | --- | --- |
| 1 | 0 à 6 | 3 : valeur 19 | Éliminer les indices 0 à 3 |
| 2 | 4 à 6 | 5 : valeur 31 | Valeur trouvée |

Deux consultations du tableau suffisent. Cette efficacité dépend d'une propriété indispensable : les valeurs sont rangées dans un ordre croissant ou non décroissant. Lorsque la valeur centrale est inférieure à la cible, aucun élément situé à sa gauche ne peut être la réponse.

Le NIST décrit cette stratégie comme une réduction répétée de l'intervalle de recherche [1]. Sans la propriété d'ordre, une telle élimination serait injustifiée.

## Pourquoi le logarithme apparaît

Une recherche linéaire inspecte les éléments successivement. Dans le pire cas, elle peut en parcourir les N. Pour la recherche binaire, la taille de l'intervalle restant est approximativement divisée par deux après chaque comparaison décisive.

Après k réductions, il reste au plus environ N / 2^k candidats. Il faut donc un nombre de réductions de l'ordre de log₂(N) pour isoler un candidat, puis le vérifier.

| Taille du tableau | Recherche linéaire : pire cas | Recherche binaire : pire cas, positions examinées |
| --- | ---: | ---: |
| 16 | 16 | 5 |
| 1 024 | 1 024 | 11 |
| 1 048 576 | 1 048 576 | 21 |

Ces valeurs sont des bornes calculées pour la version itérative à intervalle inclusif décrite ci-dessous, et non des mesures de temps d'exécution.

La complexité temporelle est O(log N) pour un tableau dont les éléments sont accessibles en temps constant. Ce n'est pas une promesse de performance universelle : sur une liste chaînée, atteindre le milieu peut nécessiter de nombreux parcours de liens.

## Traduire l'idée en C#

Il suffit de conserver deux indices délimitant la région qui pourrait encore contenir la cible.

```csharp
static int BinarySearch(int[] values, int target)
{
    int low = 0;
    int high = values.Length - 1;

    while (low <= high)
    {
        // Évite le débordement potentiel de (low + high).
        int mid = low + (high - low) / 2;

        if (values[mid] == target)
            return mid;

        if (values[mid] < target)
            low = mid + 1;
        else
            high = mid - 1;
    }

    return -1;
}
```

La précondition est que le tableau soit trié dans l'ordre non décroissant. La méthode retourne l'indice d'une occurrence, ou -1 si la cible est absente. En présence de doublons, elle ne garantit pas la première occurrence.

Les indices low et high sont inclusifs. Lorsque la valeur au milieu est trop petite, il faut avancer low au-delà de mid, et non simplement jusqu'à mid. Sinon, l'intervalle pourrait rester inchangé et la boucle ne jamais se terminer. La même logique s'applique au déplacement de high.

Cette version utilise un espace auxiliaire constant, O(1), indépendamment du nombre d'éléments.

## L'invariant : une raison de faire confiance au programme

Un algorithme n'est pas correct simplement parce qu'il réussit un exemple. Il faut expliquer pourquoi il ne peut pas perdre la réponse.

Ici, l'invariant est le suivant : si la cible existe et n'a pas encore été trouvée, au moins une occurrence se situe entre low et high, bornes incluses.

Au départ, cet intervalle couvre le tableau entier. À chaque itération, son ordre permet d'exclure une partie qui ne contient pas la cible. Lorsque low dépasse high, l'intervalle est vide : la cible ne peut plus s'y trouver.

Cette démarche — invariant, réduction de l'intervalle, condition de terminaison — est aussi importante que le code. Les supports du cours CS 2110 de Cornell développent des variantes fondées sur ces invariants [2].

## Au-delà des tableaux

La dichotomie ne sert pas uniquement à retrouver une valeur. Elle peut également rechercher une frontière, lorsque les réponses à une question suivent une propriété monotone.

Supposons qu'un système renvoie 0 pour tous les entiers inférieurs à un seuil, puis 1 à partir de ce seuil. On peut rechercher le premier entier donnant 1 en divisant progressivement le domaine de recherche. Ce raisonnement reste valable tant que cette propriété monotone est réellement satisfaite et que les bornes sont correctement définies.

La distinction est essentielle : une boîte noire quelconque ne se prête pas forcément à la recherche binaire. Il faut d'abord établir les propriétés qui autorisent l'élimination des candidats.

## Ce que la recherche binaire enseigne

Avant de se demander comment parcourir les données plus vite, il est parfois préférable de se demander quelles données n'ont pas besoin d'être parcourues.

Cette idée revient dans les structures de données, les algorithmes de décision et de nombreux problèmes de recherche. Elle marque un changement de perspective : l'efficacité ne vient pas toujours d'un ordinateur plus rapide, mais d'une meilleure compréhension de la structure du problème.

## Références

1. Paul E. Black, NIST, [Binary search — Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/binarySearch.html).
2. Cornell University, CS 2110, [Analyzing Complexity](https://www.cs.cornell.edu/courses/cs2110/2025fa/lectures/lec05/).

## Note éditoriale

Article de synthèse pédagogique préparé avec assistance rédactionnelle de l'intelligence artificielle. Le code est un exemple explicatif ; aucun résultat de benchmark ni d'expérimentation originale n'est revendiqué. Brouillon soumis à revue technique et éditoriale.
