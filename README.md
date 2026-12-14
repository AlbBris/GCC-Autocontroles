# GCC – Autocontrôles | V1 Seuils

Prototype web mobile sans serveur, destiné au relevé des seuils de gros œuvre. Aucun plan ni relevé réel n'est inclus dans le dépôt.

## Démarrage
1. Ouvrir `index.html` dans un navigateur moderne, ou servir le dossier via `python -m http.server 8000` et ouvrir `http://localhost:8000`.
2. Importer les plans PDF (chaque page devient un plan) ou des images PNG/JPEG/WebP. L'import PDF charge PDF.js 4.10.38 depuis jsDelivr et nécessite une connexion. Les plans restent dans le navigateur ; ne pas déposer les plans dans le dépôt GitHub.
3. Définir les critères contractuels de contrôle, puis cliquer sur « Placer un seuil » et sur le plan. Entrer les écarts signés par rapport au NBF aux deux extrémités, puis le constat de pente et éventuellement les deux mesures nécessaires au calcul.
4. Exporter le CSV pour Excel et régulièrement une sauvegarde JSON complète (plans + données + paramètres). La restauration remplace les données locales après confirmation.

## Conventions
- Écarts NBF en mm : négatif = trop bas, positif = trop haut. Gauche/droite vus de l'intérieur vers l'extérieur.
- Décalage latéral = valeur absolue de la différence des deux écarts.
- Pente = dénivelé / distance horizontale × 100, positive vers l'extérieur. Le mode « sens uniquement » est distinct du contrôle chiffré.
- Critères initialement vides. Une non-conformité certaine est signalée même si d'autres contrôles sont incomplets. Une pente non applicable exige une justification.
- Les critères sont communs au chantier dans cette V1. La conformité n'est pas une validation réglementaire.

## Limites de la V1
Stockage IndexedDB local par navigateur/origine ; pas de compte, synchronisation, historique de reprise, PDF de rapport ou vrai mode PWA hors connexion. Un chantier actif à la fois (sauvegarde/restauration pour changer). Les PDF sont rasterisés, pas de vectorisation. Les plans importés ne sont pas versionnés. Une sauvegarde JSON peut contenir des données confidentielles : conserver sur un espace interne approuvé. Le CDN fournit le code PDF.js, pas un service de conversion des plans. Une future version devra intégrer les dépendances localement et tester l'usage hors connexion.

## Dépôt GitHub
Ce dépôt contient uniquement le code source générique. Il est actuellement public : ne jamais commiter de plan, relevé, fichier de sauvegarde ou secret. GitHub Pages peut servir l'application statique ; vérifier les règles de confidentialité de l'entreprise avant activation. Les données sont conservées dans le navigateur, et non dans GitHub.
