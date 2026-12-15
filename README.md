# GCC – Autocontrôles | V1.10 Seuils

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
- Les critères généraux du chantier sont personnalisables par seuil. La largeur de l’ouverture permet de calculer le dévers latéral. La conformité n'est pas une validation réglementaire.
- Le traitement, son avancement et les consignes sont enregistrés séparément du résultat de conformité. Le recontrôle ne conserve pas encore un historique distinct des mesures.

## Interface V1.3
Charte jaune et anthracite GCC, logo optimisé (en-tête, favicon et icône de raccourci iOS), mise en page responsive, raccourcis plan/fiche, légende et schéma de principe dynamique du seuil. Les calculs et le format des sauvegardes restent ceux de la V1.2.

## Limites de la V1
Stockage IndexedDB local par navigateur/origine ; pas de compte, synchronisation, historique de reprise ou vrai mode PWA hors connexion. Un chantier actif à la fois (sauvegarde/restauration pour changer). Les PDF sont rasterisés, pas de vectorisation. Les plans importés ne sont pas versionnés. Une sauvegarde JSON peut contenir des données confidentielles : conserver sur un espace interne approuvé. Le CDN fournit le code PDF.js, pas un service de conversion des plans. Une future version devra intégrer les dépendances localement et tester l'usage hors connexion.

## Dépôt GitHub
Ce dépôt contient uniquement le code source générique. Il est actuellement public : ne jamais commiter de plan, relevé, fichier de sauvegarde ou secret. GitHub Pages peut servir l'application statique ; vérifier les règles de confidentialité de l'entreprise avant activation. Les données sont conservées dans le navigateur, et non dans GitHub.

## Export PDF V1.4
Cliquer sur Exporter PDF. Choisir tous les plans ou le plan actif, puis tous les seuils, les non-conformités ou les contrôles à compléter. Le rapport contient une synthèse et un tableau par plan, ainsi que des plans annotés A3 ou A4 paysage et des fiches détaillées facultatives. Les mesures et tolérances proviennent de la V1.3, sans changer les calculs. Génération locale sans bibliothèque PDF externe. Les plans restent rasterisés : les impressions ne sont pas à l’échelle. Le format A4/A3 est mixte si A3 choisi. Pour les zones très denses, se reporter au tableau associé. L’export des fiches inclut les observations et consignes : vérifier le périmètre avant diffusion.

## Export PDF V1.5
Les plans annotés sont suivis immédiatement du tableau correspondant. Les tableaux A4 paysage incluent largeur, écarts, dévers, pente, conformité, traitement, avancement, consignes et observations même si les fiches détaillées sont désactivées. Synthèse et fiches en A4 portrait ; plans en A3 ou A4 paysage. Les tolérances détaillées figurent dans les fiches facultatives. La génération reste locale.

## V1.6 – Contrôles transversal et NGF distincts
Saisir l’écart transversal mesuré (bord à bord ou planéité sous règle) et sa tolérance correspondante, puis la cote brute théorique du seuil et les cotes absolues NGF de chaque bord en mètres. Les écarts signés et le dénivelé sont calculés en mm. Les anciennes saisies relatives au NBF restent disponibles sans inventer de cotes NGF ; leur dénivelé historique est identifié comme ancien calcul. Les deux modes de mesure transversale ne sont pas interchangeables. Les exports PDF et CSV incluent les nouvelles valeurs. Aucun seuil de tolérance n’est imposé par défaut.

## V1.7 – Acceptation sans reprise
Le choix explicite « Aucune reprise nécessaire » classe le seuil comme conforme dans le suivi (repère vert, compteurs, filtres et exports). Le résultat technique initial est calculé séparément et reste visible dans la fiche, le CSV et le PDF. Un choix non défini ne déclenche aucune acceptation. Les écarts nécessitant une validation doivent être documentés dans les observations. Changer de traitement rétablit le statut calculé. Aucun changement de tolérances ou de stockage.

## V1.8 – Brut fini et export simplifié
Renseigner la cote de brut fini de référence du plan (m NGF) pour préremplir les nouveaux seuils. Chaque seuil conserve une cote propre, modifiable dans les deux modes altimétriques. Les références déjà enregistrées ne sont pas changées automatiquement. En mode NGF, les écarts sont calculés par rapport à cette référence ; en mode relatif, les écarts saisis restent inchangés. Le PDF A4 paysage privilégie les écarts explicites sous/au-dessus du NBF, les tolérances, le traitement et les consignes ; les fiches détaillées sont facultatives et désactivées par défaut. Les écarts techniques restent visibles même si le seuil est accepté sans reprise.

## V1.9 – Sol fini et réservation GO
Le plan et chaque seuil peuvent définir la cote du sol fini en mètres NGF et la réservation positive en mm (ex. 341,000 m et 10 mm donnent une cote GO de 340,990 m). Le niveau mesuré peut être saisi en NGF, en mm signés par rapport au zéro fini ou directement en écart au GO. En mode zéro fini, la réservation est ajoutée au niveau signé pour obtenir l’écart au GO ; -10 mm avec 10 mm de réservation donne 0 mm d’écart. Les anciennes cotes GO directes sont conservées et ne sont pas interprétées comme des cotes finies. Les références sont copiées lors de la création d’un seuil et peuvent être réappliquées manuellement avec confirmation. Le PDF et le CSV distinguent les trois valeurs. Aucune valeur réelle de chantier n’est intégrée par défaut.

## V1.10 – Application groupée des références
Dans les paramètres du plan, choisir le plan actif ou tout le chantier puis cliquer sur « Appliquer à tous les seuils ». L’application complète copie les références du plan source aux seuils et plans du périmètre après confirmation. Attention : les niveaux NGF particuliers sont remplacés. L’option réservation seule conserve les zéros finis et ignore les références directes GO. Les mesures, modes de saisie, tolérances et traitements ne changent pas ; les écarts calculés et statuts sont actualisés. Les références du plan sont conservées pour les nouveaux seuils. Les exports utilisent automatiquement ces valeurs.
