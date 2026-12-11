# Bayt al-Hikma

Librairie islamique fictive (projet de portfolio, BTS SIO SLAM). HTML, CSS et JavaScript sans framework ni compilation.

**Lancer :** ouvrir `index.html` dans le navigateur.

## Où modifier quoi
| Je veux changer | Fichier |
|---|---|
| Nom, devise, nouveautés, livre et portrait de la semaine, citation | `config.js` |
| Couleurs (clair et sombre) | `styles/02-theme.css` |
| Un livre | `content/books.js` |
| Un savant, sa biographie, son voyage | `content/authors.js`, `bios.js`, `journeys.js` |
| Un parcours de lecture | `content/reading-paths.js` |
| Une ville (texte, frise, quiz) | `content/cities.js` |
| Une page | `src/pages/` |

## Ajouter un livre
Dans `content/books.js`, copier une ligne de `WORKS` et suivre l'ordre indiqué en commentaire au-dessus de la liste.
L'`id` doit être unique et l'auteur doit exister dans `content/authors.js`.
Facultatif : fiche de lecture dans `content/guide.js`.

## Règles
- Les scripts sont chargés dans l'ordre par `index.html` : un nouveau fichier doit y être ajouté, avant `src/core/main.js`.
- Tout texte saisi par un visiteur passe par `esc()` avant d'être affiché (protection XSS).
- Les fichiers `styles/` se chargent dans l'ordre : `13` et `14` corrigent les précédents. Vérifier ces deux-là si un style ne s'applique pas.

## Tests
`./tests/run.sh` (Python 3, Playwright). `tests/compare.py` et `tests/screens.py` comparent deux versions du site.

## Contenus
Voir `VERIFICATION.md`. Aucune validation par un spécialiste. Éditions, prix et couvertures fictifs.
