---
title: "Le perceptron : comment une machine apprend à tracer une frontière"
description: "Comprendre le classificateur linéaire, le rôle des poids et du biais, la règle d'apprentissage et les limites d'une décision binaire."
date: "2026-12-02"
topic: ai-cryptography
level: Fondamental
tags: [perceptron, machine learning, classification, algorithmes]
concepts: [perceptron, algorithms]
status: draft
aiAssisted: true
sources:
  - https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Perceptron.html
  - https://scikit-learn.org/stable/modules/linear_model.html
---
Imaginons une machine à laquelle nous pouvons soumettre un nombre. Elle nous répond par zéro ou un. Aucun mot, aucune justification : seulement une décision.

Nous essayons 1 : zéro. Puis 9 : un. Avec 4, elle répond encore zéro ; avec 6, elle répond un. Une hypothèse apparaît : quelque part, une frontière sépare les entrées classées dans chaque catégorie.

Cette expérience de pensée offre une porte d'entrée vers le perceptron, un modèle de classification linéaire. Derrière son apparente simplicité se cachent plusieurs idées essentielles de l'apprentissage automatique.

## Une décision qui tient dans une équation

Pour une entrée numérique x, un perceptron binaire calcule un score :

```text
s = w × x + b
```

w est le poids et b le biais. Dans la convention retenue ici, le modèle renvoie 1 lorsque le score est supérieur ou égal à zéro, et 0 sinon. D'autres implémentations choisissent une convention différente pour l'égalité.

Choisissons w = 1 et b = -5. La frontière se trouve alors à x = 5.

| Entrée x | Score x - 5 | Classe |
| ---: | ---: | ---: |
| 2 | -3 | 0 |
| 4 | -1 | 0 |
| 5 | 0 | 1 |
| 8 | 3 | 1 |

Ce ne sont pas des probabilités. Le score est une quantité intermédiaire utilisée pour prendre une décision.

Avec plusieurs caractéristiques, on additionne leurs contributions pondérées. Pour deux entrées, la frontière est une droite ; en dimension supérieure, elle est un hyperplan, à condition que le vecteur des poids ne soit pas nul.

## Apprendre des erreurs

Jusqu'ici, les paramètres étaient choisis à la main. La question suivante est plus intéressante : comment les ajuster à partir d'exemples étiquetés ?

Une règle classique du perceptron modifie les paramètres lorsqu'une prédiction est incorrecte. Avec des classes codées 0 et 1, un taux d'apprentissage positif eta et une prédiction yHat, la mise à jour s'écrit :

```text
erreur = y - yHat
w = w + eta × erreur × x
b = b + eta × erreur
```

Pour plusieurs entrées, chaque poids est ajusté en fonction de sa caractéristique correspondante. L'idée est de déplacer la frontière dans une direction qui corrige l'erreur observée.

Voici une illustration en C#, volontairement limitée à une seule caractéristique :

```csharp
double w = 0, b = 0;
double eta = 0.1;
(int X, int Y)[] data = { (1, 0), (3, 0), (7, 1), (9, 1) };

for (int epoch = 0; epoch < 100; epoch++)
{
    foreach (var (x, y) in data)
    {
        int prediction = w * x + b >= 0 ? 1 : 0;
        int error = y - prediction;
        w += eta * error * x;
        b += eta * error;
    }
}
```

Ce programme est un exemple pédagogique, pas un résultat d'entraînement mesuré. Les exemples ne déterminent pas une frontière unique : plusieurs seuils peuvent séparer correctement ces quatre points. Une implémentation complète doit également prévoir des critères d'arrêt et une évaluation sur des données distinctes. La documentation de scikit-learn décrit un classificateur perceptron linéaire et son implémentation par descente de gradient stochastique [1, 2].

## Interroger une boîte noire

Si le modèle est inaccessible mais accepte des entrées, nous pouvons observer ses réponses. Pour une frontière unique sur un intervalle entier, avec un comportement monotone connu, une recherche dichotomique permet de réduire le nombre de requêtes.

Cela rejoint un principe déjà étudié dans [la recherche binaire](/articles/recherche-binaire) : éliminer ce qui ne peut pas être la réponse.

Mais la monotonie est une hypothèse, non une conséquence du simple fait que la sortie vaut 0 ou 1. Une boîte noire arbitraire pourrait changer de classe plusieurs fois. Même une frontière correctement identifiée ne révèle pas nécessairement les paramètres internes : multiplier tous les poids et le biais par une même constante positive préserve les décisions.

## Une limite qui ouvre une nouvelle question

Considérons maintenant XOR, une fonction logique qui vaut 1 lorsque ses deux entrées binaires diffèrent.

| x₁ | x₂ | XOR |
| ---: | ---: | ---: |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Dans le plan, les deux points positifs occupent des coins opposés d'un carré, comme les deux points négatifs. Aucune droite ne peut séparer ces deux ensembles. Un perceptron unique appliqué directement à ces deux caractéristiques ne peut donc pas représenter XOR exactement.

Pour dépasser cette limite, il faut transformer les caractéristiques ou combiner plusieurs unités avec des transformations non linéaires. C'est une des idées qui motivent l'étude des réseaux neuronaux multicouches.

Le perceptron ne résume pas l'intelligence artificielle. Il permet toutefois d'isoler une question fondamentale : quelles décisions un modèle est-il capable de représenter, et comment ses paramètres évoluent-ils à partir des erreurs ?

## Références

[1] scikit-learn — Perceptron, documentation de l'API.

[2] scikit-learn — Linear Models, guide utilisateur.
