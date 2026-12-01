# Editorial Studio

Le Studio utilise le flux OAuth d'une GitHub App privée, pas un jeton personnel partagé. Il reste désactivé tant que la configuration serveur est incomplète et dans les previews Vercel. Il vérifie l'identifiant numérique du propriétaire et stocke le jeton utilisateur chiffré dans un cookie HttpOnly Secure de courte durée. State, PKCE et vérification de l'origine protègent les échanges. Les permissions GitHub s'appliquent également.

## Activation (intervention du propriétaire)

1. Dans GitHub Settings → Developer settings → GitHub Apps → New GitHub App, créer une application privée. Homepage : origine HTTPS du site. Callback : origine + /api/studio/callback. Désactiver le webhook si inutile. Activer l'expiration des jetons utilisateur. Permissions du dépôt : Contents read/write, Pull requests read/write, Metadata read. Installer uniquement sur YakeDev/knowledge-platform.
2. Dans Vercel, environnement Production uniquement, définir STUDIO_ORIGIN (origine HTTPS exacte, sans slash final), STUDIO_GITHUB_CLIENT_ID, STUDIO_GITHUB_CLIENT_SECRET, STUDIO_OWNER_ID (identifiant numérique du propriétaire GitHub), STUDIO_SESSION_SECRET (32 octets aléatoires en base64, par exemple générés localement avec openssl rand -base64 32). Ne jamais copier ces secrets dans GitHub, ni dans un chat.
3. Redéployer, ouvrir /studio, vérifier la connexion, tester une proposition de brouillon et la déconnexion. Les secrets doivent rester côté serveur. Tester un compte non autorisé, l'expiration, le refus d'origine et les conflits de SHA.
4. Vérifier la PR et ses checks avant fusion. Les brouillons sont publics dans le dépôt, pas sur le site.

## Portée initiale

Création, modification, prévisualisation Markdown (images désactivées), proposition de publication et archivage des articles via PR. Les champs de recherche existants sont conservés, mais leur édition structurée et celle des concepts, ressources, parcours, médias ne sont pas encore implémentées. Aucun merge automatique. Les modifications non soumises restent en mémoire du navigateur et sont perdues au rechargement. Pas de stockage de brouillons privés dans le repo public.

Références officielles : https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app et https://docs.github.com/en/rest/repos/contents. Une revue de sécurité et un test d'intégration OAuth effectif sont requis avant activation.

## Interface

Les articles disposent d'un menu contextuel accessible au clavier (modifier, prévisualiser, préparer l'archivage). Le changement d'article ne demande une confirmation intégrée que si des modifications locales non soumises existent. Aucun dialogue JavaScript bloquant (alert/confirm) n'est utilisé dans cet éditeur.

### Iconographie

Lucide React est la bibliothèque d’icônes de référence : imports nommés, traits cohérents (1,8), couleur héritée, tailles de 14 à 22 px. Les icônes décoratives sont masquées aux technologies d’assistance ; les contrôles sans texte disposent d’un nom accessible. Les schémas et le logo restent des SVG spécifiques au produit.
