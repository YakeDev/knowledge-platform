# 0.9 — Consolidation technique
- YAML strict : interdiction des sélecteurs de langage dans le front matter ; tests de régression.
- Studio : limite des requêtes en octets avant parsing JSON, délai de requête GitHub, réponses privées non mises en cache et non indexables.
- CSP partielle (object-src, base-uri, frame-ancestors, form-action) ; pas encore de politique script-src avec nonce.
- Affichage public des sources, licence et déclaration IA ; images Markdown limitées au répertoire local /images/.
- Canonical des articles, cache React de lecture au sein du rendu serveur, focus, mouvement réduit et très petits écrans.
- À valider : tests navigateur mobile et clavier, login/logout et soumission réels, mesures Lighthouse et audits de dépendances, verrouillage des versions par lockfile, et tests de sécurité OAuth. La permission GitHub Contents couvre le dépôt entier, pas seulement le contenu. Aucun audit exhaustif ni score de performance revendiqué.

Décision du propriétaire : protection de main non exigée pour 1.0 ; conserver PR et checks.
