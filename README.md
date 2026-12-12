# Chœur de Noël

Le répertoire du chœur (25 chants, partitions et paroles), sous forme de web app installable sur le téléphone.

**Site :** https://quentinperry.github.io/choeur-de-noel/

## Installer sur le téléphone
- **iPhone (Safari) :** bouton Partager → « Sur l'écran d'accueil ».
- **Android (Chrome) :** menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »).

Après une première ouverture, tout fonctionne **hors ligne**.

## Fonctions
- Sommaire numéroté, un chant par écran, précédent / suivant.
- Partition avec zoom (boutons ou pincement), plein écran paysage.
- Paroles avec taille de texte réglable.
- Mode nuit 🌙 (fond noir pur, partitions inversées) pour économiser la batterie.

## Mettre à jour
Les modifications de `index.html` arrivent toutes seules (la page est chargée depuis le réseau quand il y en a). Pour les autres fichiers (images, icônes), changer la version dans `sw.js` (`choeur-v8` → `choeur-v9`, etc.).
