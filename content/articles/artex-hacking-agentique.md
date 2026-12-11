---
title: "ARTEX : du hacking traditionnel au hacking agentique"
description: "Comment les agents intelligents transforment les tests d'intrusion, accélèrent les menaces et imposent de nouvelles exigences aux professionnels de la cybersécurité."
date: "2026-12-11"
topic: cybersecurity
level: Intermédiaire
tags: [ARTEX, intelligence artificielle, Red Team, agents IA, Threat Intelligence]
concepts: [networks, web-security, programming]
status: published
publishedAt: "2026-12-11T05:30:42.791Z"
license: All-Rights-Reserved
aiAssisted: true
sources:
  - https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/
  - https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/
  - https://www.microsoft.com/en-us/security/blog/2026/11/06/artex-abuse-expands-as-cybercriminals-target-financial-sector/
  - https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks
  - https://cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex
  - https://content.govdelivery.com/accounts/USDHSCISA/bulletins/434989d
  - https://threatbook.io/blog/artex-official-faq-from-threatbook
---
Pendant longtemps, l'automatisation en cybersécurité a surtout consisté à demander à une machine de répéter une opération. Un script exécutait des instructions ; un scanner appliquait des contrôles ; un analyste interprétait les résultats. Mais que se passe-t-il lorsque le logiciel participe lui-même à cette interprétation ?

ARTEX, un framework de tests d'intrusion fondé sur des agents d'intelligence artificielle, rend cette question particulièrement concrète. Son histoire, de sa publication en juillet 2026 aux alertes de sécurité de l'automne, révèle une transformation importante : l'automatisation ne concerne plus seulement l'exécution, mais aussi une partie de la décision.

## Ce qu'est réellement ARTEX

ARTEX n'est pas un grand modèle de langage indépendant. C'est un logiciel qui s'appuie sur des modèles de langage pour coordonner des outils et interpréter des observations. Il appartient à la famille des frameworks offensifs agentiques.

Un agent logiciel se distingue d'un chatbot classique par sa capacité à interagir avec des ressources externes et à adapter son comportement en fonction des informations obtenues. Cette distinction ne signifie pas qu'il comprend parfaitement son environnement : ses décisions restent tributaires de la qualité de ses données, des outils disponibles et des limites imposées par son architecture.

## Une autre forme d'automatisation

Un programme déterministe exécute des règles définies à l'avance. Un agent piloté par un modèle de langage peut produire des interprétations variables, proposer des hypothèses et réviser une analyse. Il introduit donc de la souplesse, mais également de l'incertitude.

| Approche | Principe | Limite principale |
|---|---|---|
| Script | Instructions prédéfinies | Adaptation limitée |
| Scanner | Contrôles spécialisés | Résultats parfois ambigus |
| Agent IA | Interprétation contextuelle et interaction avec des outils | Erreurs, imprévisibilité et contrôle des actions |
| Analyste humain | Jugement contextualisé et responsabilité | Temps et capacité de traitement |

Ces approches peuvent coexister. Il serait erroné de considérer l'agent comme un remplacement automatique du spécialiste.

## Une chronologie révélatrice

- Juillet 2026 : publication initiale d'ARTEX sur GitHub par Autumn-27, selon Microsoft.
- Septembre 2026 : Microsoft situe les premières activités observées de Storm-0940 utilisant ce framework au moins dès cette période.
- Octobre 2026 : le dépôt original est retiré ; Google Threat Intelligence indique que des copies continuent néanmoins de circuler.
- 21 octobre 2026 : Microsoft publie son analyse d'une campagne liée à Storm-0940.
- 6 novembre 2026 : Microsoft documente également une campagne à motivation financière.
- 25 novembre 2026 : Microsoft publie une synthèse destinée aux défenseurs.
- 1er décembre 2026 : un bulletin de la CISA appelle à renforcer les défenses face aux frameworks offensifs agentiques.

ThreatBook revendique par ailleurs la propriété intellectuelle du projet et présente des offres commerciales. Il s'agit de la position déclarée par cette entreprise, non d'une vérification indépendante de ses droits.

## Pourquoi l'impact dépasse la seule intelligence artificielle

Le changement tient autant à l'organisation du travail qu'à la technologie. Une analyse assistée peut réduire le temps nécessaire pour examiner des observations. À grande échelle, cette accélération peut accroître la pression sur les équipes de sécurité, comme le montrent les rapports de Microsoft et de Google.

Cela ne démontre pas que les agents découvrent systématiquement des vulnérabilités inédites ou réussissent toutes leurs opérations. Leur efficacité dépend notamment des capacités du modèle, de l'environnement et de la qualité des contrôles de sécurité.

L'affaire pose aussi une question propre au logiciel libre : retirer un dépôt ne suffit pas nécessairement à faire disparaître les copies déjà distribuées. L'histoire d'ARTEX illustre cette difficulté sans permettre de conclure que l'ouverture du code est, en elle-même, la cause des abus.

## Comment doivent évoluer les défenses ?

Les principes fondamentaux demeurent pertinents : inventorier les actifs, corriger les vulnérabilités, limiter les privilèges, protéger les identités et surveiller les événements de sécurité. L'accélération des menaces rend leur mise en œuvre continue plus importante.

Pour les organisations qui développent leurs propres agents de sécurité, des exigences supplémentaires apparaissent : périmètres d'autorisation explicites, séparation des responsabilités, validation humaine des actions sensibles, journalisation et isolation des outils. Les données analysées doivent également être considérées comme potentiellement non fiables, notamment en raison du risque d'injection d'instructions.

## Une expérience pédagogique : analyser sans agir

Pour étudier ce paradigme sans exposer de systèmes réels, imaginons un assistant chargé d'examiner un jeu de journaux fictifs. Son unique mission consiste à distinguer les observations des hypothèses et à proposer des mesures de vérification. Il ne dispose d'aucun accès réseau ni de capacité d'exécution de commandes.

On peut comparer son rapport à une analyse humaine : quelles conclusions sont justifiées ? Lesquelles sont spéculatives ? Quels événements ont été oubliés ? Cet exercice permet d'évaluer le raisonnement assisté plutôt que de confondre autonomie et fiabilité.

## Conclusion

ARTEX rappelle que la cybersécurité agentique n'est pas simplement une version plus rapide des outils traditionnels. Elle ajoute une nouvelle couche de décision logicielle, avec ses possibilités, ses erreurs et ses responsabilités.

Pour le futur ingénieur en sécurité, la priorité reste de comprendre les réseaux, les systèmes, les applications et leurs mécanismes de confiance. C'est cette connaissance qui permet de juger les résultats d'une intelligence artificielle au lieu de leur accorder une confiance aveugle.

*Note éditoriale : synthèse documentaire arrêtée au 11 décembre 2026, rédigée avec assistance IA. Aucun essai d'ARTEX ni résultat expérimental personnel n'est revendiqué.*
