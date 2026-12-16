# BEKA — Ramadan Planner

Application web progressive installable (PWA), conçue à partir du planner BEKA de 50 pages. Interface mobile en arabe et en français, avec les couleurs de référence : bordeaux `#6C151E`, vert `#0F3D3A` et crème `#F5DABF`. La page d'accueil présente le service et l'offre mensuelle à 2 000 DZD.

## Démarrer

Ouvrir `index.html` pour l'accueil et `planner.html` pour le planner. Pour installer l'application et activer le mode hors connexion, servir ce dossier avec un hébergement HTTPS ou un serveur local. Dans le navigateur mobile, choisir « Ajouter à l'écran d'accueil ».

## Contenu repris du planner

- Introduction, intention et conseils d'utilisation du planner.
- Six catégories d'objectifs du mois.
- 31 pages quotidiennes avec horaires, six prières, lecture du Coran, adhkar, priorités, gratitude, repas, eau, humeur et notes.
- Pauses de réflexion aux jours 5, 10, 15, 20, 25 et 30.
- Espace spécial pour les dix dernières nuits et la doua de Laylat al-Qadr.
- Félicitations de fin de Ramadan, bilan du mois et objectifs de continuité.
- Sauvegarde locale, export/import JSON et changement de langue.
- Page d'accueil, offre d'abonnement à 2 000 DZD/mois et écran de paiement BaridiMob par virement manuel.

## Paiement et abonnement

`payment-config.js` permet d'afficher le nom public du marchand, son compte CCP/RIP ou le chemin vers son QR BaridiPay. N'y ajoutez que des coordonnées destinées à être montrées aux clients. La demande de paiement actuelle reste en attente sur l'appareil du visiteur ; elle n'est ni transmise au marchand, ni vérifiée automatiquement. Le renouvellement est manuel.

Cette version reste un prototype de parcours. Il faut un backend avec authentification, base de données, notification au gestionnaire, validation des reçus/références et gestion des dates d'expiration pour activer de vrais abonnements et protéger l'accès au planner. Aucun mot de passe, code PIN ou OTP BaridiMob ne doit être demandé ou stocké.
