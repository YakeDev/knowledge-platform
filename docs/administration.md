# Guide d'administration YAKEDEV

## Accès et exploitation
Site : https://yakedev.vercel.app ; Studio : /studio ; dépôt : YakeDev/knowledge-platform ; hébergement : Vercel, projet yakedev. Aucun abonnement supplémentaire prévu. La configuration OAuth reste exclusivement dans les variables Production de Vercel. Voir [activation Studio](editorial/studio.md). Ne jamais publier les valeurs secrètes, fichiers .pem, cookies ou jetons.

## Publier un article
Se connecter au Studio via GitHub. Choisir Nouvel article ou le menu d'un article existant. Renseigner identifiant unique, titre, résumé, date, domaine, niveau, tags, concepts, sources HTTPS, déclaration IA, licence et texte Markdown. Prévisualiser. Choisir Brouillon pour enregistrer sans visibilité publique ou Publication proposée pour publier. Soumettre à GitHub ; ouvrir la PR, examiner les changements, checks et preview. Fusionner seulement après validation. Vérifier Vercel READY pour le commit fusionné, puis l'article, recherche, RSS et sitemap. Un brouillon dans le dépôt public n'est pas confidentiel. Pour archiver, proposer le statut archived et fusionner ; l'URL publique disparaît. Pas de suppression définitive automatique. Les modifications non soumises sont perdues au rechargement.

## Incidents
401 : se reconnecter. 403 : vérifier domaine et origine exacte. 409 : recharger l'article et réconcilier les modifications. 502 : vérifier les permissions de la GitHub App et l'existence d'une branche/PR avant nouvelle soumission. En cas de secret exposé, révoquer ou régénérer dans GitHub/Vercel, redéployer, invalider les sessions en renouvelant STUDIO_SESSION_SECRET. En cas de déploiement défectueux, utiliser le rollback Vercel vers un déploiement READY connu, puis corriger le code par PR ; contrôler l'état de l'assignation automatique du domaine. Ne pas réécrire l'historique Git. Ne pas soumettre de contenu sensible.

## Maintenance
Node 22+, npm. Exécuter npm install, npm run typecheck, npm test, npm run content:check, npm run build. Consulter Release audit pour npm audit, rapports Lighthouse, axe et captures de viewport. Ne pas utiliser npm audit fix --force sans revue de compatibilité. Branches dédiées, PR et checks avant fusion ; protection main non imposée selon la décision du propriétaire. L'application GitHub a des droits Contents sur le dépôt entier : les restrictions de chemin sont applicatives, non garanties par GitHub. Pas de compte public ni de base de données. Le dépôt constitue l'historique des textes.

## Limites
Le Studio ne gère pas encore les médias, ressources, parcours, métadonnées de recherche structurées ni les brouillons privés. La déconnexion supprime le cookie local mais ne révoque pas immédiatement le jeton GitHub. Le CMS reste verrouillé en preview. Les tests authentifiés nécessitent le propriétaire ; ne jamais transmettre sa session à la CI.

## Audience Analytics

Depuis le tableau de bord Vercel du projet yakedev, ouvrir Analytics et cliquer sur Enable avant le prochain déploiement de production. Après déploiement READY, ouvrir une page publique dans un navigateur et vérifier la requête de page vue, puis le tableau de bord. L’accès depuis /studio est réservé à la session éditeur ; Vercel exige sa propre authentification. Les événements ne sont envoyés qu’en production, hors Studio et API ; les paramètres et fragments URL sont supprimés. Aucun suivi nominatif ni base de données dédiée. Hobby : 50 000 événements mensuels partagés, historique garanti un mois ; événements personnalisés non inclus. Les robots connus sont filtrés par le fournisseur, sans garantie exhaustive. Les bloqueurs de scripts peuvent réduire les mesures. La collecte n’est pas rétroactive. La désactivation s’effectue dans Vercel et par retrait du composant si nécessaire. Documentation : https://vercel.com/docs/analytics/quickstart.
