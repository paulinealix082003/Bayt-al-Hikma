# Contexte pour Claude

Site fictif « Bayt al-Hikma » de Mattéo (portfolio BTS SIO SLAM). Lire `README.md` pour la structure.

## Façon de travailler
- Répondre en français, court et direct. Une seule tâche par session.
- Demande ambiguë : demander quelle partie est visée avant de modifier ou d'annuler.
- Ne changer que ce qui est demandé. Lancer `./tests/run.sh` après modification.
- Expliquer brièvement le mécanisme : Mattéo doit pouvoir défendre ce code devant un jury.

## Décisions de Mattéo (ne pas revenir dessus sans demande)
- Garder l'accueil actuel (section « Voyager à travers le savoir » et pied de page d'origine). Une refonte a été refusée.
- Chronologie : frise encadrée à fond bleu nuit, une barre par vie (défilement horizontal). Ne pas la remplacer par une liste claire.
- Garder la présentation actuelle des parcours de lecture.
- Pas d'images de ville dans les encadrés du site.
- Pas de liens « sources » sur les pages.
- Pas de contenu caché derrière des déroulants, pas d'animations chargées.
- Les Cités du savoir plaisent beaucoup : c'est la référence de style.

## Contraintes
- Doit fonctionner en ouvrant `index.html` (`file://`) : pas de `fetch`, pas de modules ES.
- Ne rien inventer dans les contenus historiques ou religieux ; signaler ce qui n'est pas vérifié. Pas d'avis religieux.

## État
- Fonctionnel et testé avec Chromium. Jamais testé sur un vrai téléphone, Firefox ou Safari.
- Contenus : partiellement recoupés (`VERIFICATION.md`).
