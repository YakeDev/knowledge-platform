---
title: "Comment un ordinateur additionne : des bits aux portes logiques"
description: "Comprendre la représentation binaire, l'algèbre de Boole, les lois de De Morgan et la construction d'un additionneur, avec des exercices et des ressources pour pratiquer."
date: "2026-12-02"
topic: computer-science
level: Fondamental
tags: [binaire, logique booléenne, portes logiques, architecture, CSharp]
status: published
publishedAt: "2026-12-02T16:43:25Z"
aiAssisted: true
license: All-Rights-Reserved
sources:
  - https://cs50.harvard.edu/extension/2026/spring/notes/0/
  - https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/boolean-logical-operators
  - https://www.nand2tetris.org/project01
  - https://www.nand2tetris.org/project02
  - https://learn.circuitverse.org/
  - https://www.nand2tetris.org/software
  - https://exercism.org/tracks/csharp/exercises/annalyns-infiltration
---
Une ligne de C# suffit pour demander à une machine d'additionner deux nombres : `int result = 5 + 3;`. Mais que se passe-t-il sous cette abstraction ? Comment un ensemble de composants électroniques peut-il produire le résultat huit sans connaître les chiffres tels que nous les écrivons ?

Pour répondre à cette question, il faut partir de deux états, construire des règles de décision, puis assembler ces règles en circuits capables de calculer. Ce parcours relie les mathématiques discrètes, la programmation et l'architecture des ordinateurs.

## 1. Deux états, une multitude de possibilités

Un bit est un chiffre binaire : 0 ou 1. Dans un circuit numérique, ces valeurs correspondent à des états logiques, généralement représentés par des plages de tension. Elles ne désignent pas nécessairement une tension nulle et une tension précise dans toutes les technologies.

Avec deux bits, quatre configurations sont possibles : 00, 01, 10 et 11. Chaque bit supplémentaire double le nombre de configurations.

| Nombre de bits | Configurations |
| ---: | ---: |
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| 4 | 16 |
| 8 | 256 |

Pour n bits indépendants, le nombre de configurations est 2ⁿ. Le problème inverse consiste à trouver le plus petit entier n tel que 2ⁿ soit supérieur ou égal au nombre N d'états à représenter. Pour N positif, cela correspond à log₂(N) arrondi à l'entier supérieur.

Prenons un processeur fictif possédant neuf instructions. Trois bits ne suffisent pas, car ils n'offrent que huit codes. Quatre bits donnent seize codes distincts : neuf peuvent être attribués aux instructions et sept restent inutilisés.

Il est inutile de réserver un bit à chaque instruction si une seule doit être identifiée à la fois. L'encodage à un seul bit actif (*one-hot encoding*) est une autre stratégie, utile dans certains circuits, mais elle répond à des compromis différents.

## 2. Lire un nombre binaire

L'écriture binaire est positionnelle. De droite à gauche, les positions ont pour poids 1, 2, 4, 8, etc.

| Nombre binaire | Calcul | Décimal |
| --- | --- | ---: |
| 001 | 1 | 1 |
| 010 | 2 | 2 |
| 011 | 2 + 1 | 3 |
| 100 | 4 | 4 |
| 101 | 4 + 1 | 5 |

Un octet de huit bits possède 256 configurations ; interprété comme un entier non signé, il représente les valeurs de 0 à 255. Le nombre de configurations n'est pas la valeur maximale.

Ces mêmes bits pourraient représenter autre chose, selon la convention utilisée. La représentation et la signification ne sont pas synonymes.

## 3. L'algèbre de Boole : calculer avec des valeurs logiques

La logique booléenne manipule deux valeurs, vrai et faux. En C#, le type bool les représente par `true` et `false`. Dans les tables de vérité ci-dessous, nous utiliserons 1 et 0.

Une table de vérité énumère toutes les entrées possibles et indique la sortie associée à chacune.

| A | B | AND | OR | XOR | NAND | NOR |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

AND exige que les deux entrées soient vraies. OR exige qu'au moins une le soit. XOR, le OU exclusif, exige que les deux entrées soient différentes. NOT inverse son unique entrée : 0 devient 1, et 1 devient 0. NAND et NOR sont respectivement les négations de AND et de OR.

Une analogie électrique permet de visualiser AND et OR : deux interrupteurs en série exigent la fermeture des deux pour alimenter une ampoule ; en parallèle, un seul chemin fermé suffit. Ce sont des modèles simplifiés. Les portes des circuits numériques modernes sont généralement réalisées à l'aide de transistors.

## 4. Du circuit au langage C#

Les opérateurs booléens ont une traduction directe dans le langage :

| Opération | Expression C# |
| --- | --- |
| NOT | `!A` |
| AND conditionnel | `A && B` |
| OR conditionnel | `A \|\| B` |
| XOR | `A ^ B` |
| NAND | `!(A && B)` |
| NOR | `!(A \|\| B)` |

Considérons une règle d'accès fictive :

```csharp
bool isAdmin = false;
bool isEmployee = true;
bool hasBadge = false;

bool access = isAdmin || (isEmployee && hasBadge);
```

L'accès est refusé. Un administrateur peut accéder sans autre vérification ; une personne non administratrice doit être employée et posséder un badge.

C# applique l'évaluation en court-circuit (*short-circuit evaluation*) pour && et || : si le résultat est déjà déterminé par l'opérande gauche, l'opérande droit n'est pas évalué. Les opérateurs & et | sur des booléens évaluent en revanche leurs deux opérandes. Cette distinction peut avoir des conséquences lorsqu'une expression appelle une méthode ou possède un effet de bord.

Pour les opérateurs étudiés, NOT est prioritaire sur XOR, XOR sur AND conditionnel, et AND conditionnel sur OR conditionnel. Les parenthèses rendent les intentions plus claires. Le symbole ^ n'est pas un opérateur de puissance en C#.

## 5. Équivalence et lois de De Morgan

Deux expressions booléennes sont équivalentes lorsqu'elles produisent la même sortie pour toutes les entrées possibles. Elles ne doivent pas nécessairement être écrites de la même manière.

Les deux lois de De Morgan s'expriment ainsi :

```text
NOT (A AND B) = (NOT A) OR (NOT B)
NOT (A OR B)  = (NOT A) AND (NOT B)
```

Pour démontrer la première, il suffit de comparer les quatre lignes de la table de vérité :

| A | B | NOT (A AND B) | (NOT A) OR (NOT B) |
| ---: | ---: | ---: | ---: |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |

Les colonnes coïncident. Ce n'est pas une intuition, mais une preuve exhaustive pour deux variables.

Attention à ne pas confondre équivalence et complémentarité. AND et OR ne sont ni équivalents ni toujours opposés : leurs sorties coïncident pour 00 et 11. En revanche, OR et NOR donnent des résultats opposés pour chaque entrée.

Le même raisonnement permet de vérifier que XOR peut être construit avec AND, OR et NOT :

```csharp
(A && !B) || (!A && B)
```

Cette composition introduit une idée fondamentale de l'ingénierie : fabriquer un composant complexe à partir de composants plus simples. NAND et NOR sont même des portes universelles : chacune de ces familles suffit à représenter toute fonction booléenne.

## 6. Le demi-additionneur : une première machine à calculer

Dans le système décimal, 9 + 1 produit un chiffre de somme nul et une retenue de 1. En binaire, 1 + 1 produit également une retenue de 1 : le résultat est 10 en base deux.

Un demi-additionneur (*Half Adder*) reçoit deux bits A et B. Il fournit deux bits : Sum (somme) et Carry (retenue).

| A | B | Carry | Sum |
| ---: | ---: | ---: | ---: |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

La colonne Sum correspond exactement à XOR ; Carry correspond à AND. Deux portes suffisent donc, si XOR et AND sont disponibles.

```text
A, B --> XOR --> Sum
A, B --> AND --> Carry
```

En lisant Carry puis Sum, on obtient le résultat binaire sur deux bits. Les opérateurs de C# permettent de simuler cette relation logique ; ils ne fabriquent pas physiquement les portes électroniques.

## 7. L'additionneur complet : gérer une retenue entrante

Le demi-additionneur ne peut pas recevoir une retenue issue d'une colonne précédente. L'additionneur complet (*Full Adder*) possède donc trois entrées : A, B et Cin (*Carry In*), ainsi que deux sorties : Sum et Cout (*Carry Out*).

Il existe huit combinaisons d'entrées. Le résultat maximal est 1 + 1 + 1 = 3, soit 11 en binaire.

| A | B | Cin | Cout | Sum |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

Un premier demi-additionneur calcule S1 et C1 à partir de A et B. Un deuxième calcule Sum et C2 à partir de S1 et Cin. Une porte OR combine C1 et C2.

```text
(A, B)   --> Half Adder 1 --> (S1, C1)
(S1, Cin)--> Half Adder 2 --> (Sum, C2)
(C1, C2) --> OR           --> Cout
```

La retenue sortante peut alimenter la retenue entrante d'un autre additionneur. C'est le principe d'un additionneur à propagation de retenue (*Ripple Carry Adder*). Les circuits de calcul réels peuvent utiliser des architectures plus rapides ; le modèle présenté ici sert à comprendre leur fondement, pas à décrire tous les détails d'un processeur moderne.

## 8. Exercices progressifs, sans regarder les solutions

Ces exercices originaux peuvent être réalisés sur papier, y compris hors connexion.

| Exercice | Travail demandé |
| --- | --- |
| E1 — Encodage | Trouver le nombre minimal de bits pour 50 états et le nombre de codes libres. |
| E2 — Conversion | Convertir 6, 13 et 19 en binaire ; convertir 1011 et 11001 en décimal. |
| E3 — Conditions | Construire la table de vérité de A OR (B AND NOT C). |
| E4 — Équivalence | Démontrer la deuxième loi de De Morgan par une table de vérité. |
| E5 — XOR | Reconstruire XOR avec AND, OR et NOT, puis vérifier les quatre entrées. |
| E6 — Full Adder | Pour A=1, B=0, Cin=1, calculer les deux sommes et retenues intermédiaires, puis les sorties finales. |
| E7 — Addition | Additionner 1011 et 0110 en binaire, colonne par colonne. |

Pour chaque exercice, vérifier le résultat avec une méthode indépendante lorsque cela est possible. Une bonne solution doit pouvoir être expliquée et reproduite.

## 9. Documentation et laboratoires pour aller plus loin

| Ressource | Utilisation conseillée |
| --- | --- |
| [CS50 — Lecture 0](https://cs50.harvard.edu/extension/2026/spring/notes/0/) | Bits, représentation binaire et information. |
| [Microsoft Learn — Opérateurs booléens](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/boolean-logical-operators) | Syntaxe C#, priorité et court-circuit. |
| [CircuitVerse — Livre interactif](https://learn.circuitverse.org/) | Lire les sections sur les portes et circuits combinatoires, puis expérimenter visuellement. |
| [Nand2Tetris — Projet 1](https://www.nand2tetris.org/project01) | Construire les portes élémentaires à partir de NAND. |
| [Nand2Tetris — Projet 2](https://www.nand2tetris.org/project02) | Construire les additionneurs, puis une ALU pédagogique. |
| [Nand2Tetris — Logiciels](https://www.nand2tetris.org/software) | Accéder au simulateur en ligne ou préparer les outils locaux. |
| [Exercism — Annalyn's Infiltration](https://exercism.org/tracks/csharp/exercises/annalyns-infiltration) | S'entraîner aux décisions booléennes en C#. |

Le cours Nand2Tetris accompagne l'ouvrage *The Elements of Computing Systems*, de Noam Nisan et Shimon Schocken. Il propose une démarche particulièrement intéressante : construire un ordinateur pédagogique et sa pile logicielle à partir de composants élémentaires. Ses exercices matériels emploient un langage de description de matériel, pas C#.

Pour d'autres défis de programmation, consulter également [les plateformes d'entraînement algorithmique en C#](/articles/entrainement-algorithmique-csharp).

## 10. TP de consolidation : Binary Adder Simulator

Après la lecture et quelques exercices, concevoir une application console C# qui simule un Half Adder et un Full Adder. Elle doit accepter uniquement les entrées binaires valides, afficher Sum et Carry Out, présenter le résultat binaire et son équivalent décimal, et réutiliser le premier composant dans le second.

Ne pas utiliser l'opérateur arithmétique + pour calculer les sorties logiques. Prévoir des méthodes distinctes et tester les quatre entrées du demi-additionneur puis les huit entrées de l'additionneur complet. La solution complète n'est pas fournie : elle constitue précisément l'objet de l'entraînement.

Ce TP est une mise en pratique, non un prérequis à la lecture. Il est préférable de consolider les conversions binaires et les tables de vérité avant de le commencer.

## Comprendre avant de construire

Le trajet d'un simple bit vers un circuit d'addition met en évidence une idée souvent cachée par les langages de haut niveau : le calcul peut être décomposé en règles logiques élémentaires. Un processeur complet exige bien d'autres composants, notamment des registres, une unité de contrôle et des circuits de communication, mais les additionneurs constituent une première étape vers la compréhension de son architecture.

Ce que l'on apprend en construisant un tel circuit n'est pas seulement à additionner. C'est à spécifier un comportement, le décomposer, vérifier toutes les entrées et composer des éléments fiables.

*Article pédagogique issu d'une séance d'apprentissage du 2 décembre 2026, rédigé avec assistance IA. Les exemples et exercices sont illustratifs ; aucun résultat de simulation matérielle ou de test logiciel n'est revendiqué.*
