"use strict";

const place = (name, now, lat, lon, from, to, text) => ({ name, now, lat, lon, from, to, text });
const PLACES = {
  bagdad:     place("Bagdad", "Irak", 33.31, 44.37, 8, 13, "Capitale abbasside fondée en 762, grand foyer de traduction et de savoir."),
  damas:      place("Damas", "Syrie", 33.51, 36.29, 7, 15, "Ancienne capitale omeyyade, haut lieu des sciences du hadith, du droit et de l'histoire."),
  caire:      place("Le Caire", "Égypte", 30.04, 31.24, 9, 20, "Autour d'al-Azhar et des madrasas, un centre majeur, surtout à l'époque mamelouke."),
  mecque:     place("La Mecque", "Arabie saoudite", 21.39, 39.86, 7, 20, "Lieu du pèlerinage, où les savants de tous les pays se rencontrent."),
  medine:     place("Médine", "Arabie saoudite", 24.47, 39.61, 7, 9, "Premier centre de transmission du hadith et du droit."),
  unayza:     place("'Unayza", "Arabie saoudite", 26.09, 43.99, 19, 20, "Ville du Qasîm, au centre de l'Arabie, foyer d'enseignement religieux."),
  bassora:    place("Bassora", "Irak", 30.51, 47.81, 7, 11, "Port et foyer des études de grammaire, de langue et de prose arabe."),
  alep:       place("Alep", "Syrie", 36.20, 37.16, 10, 13, "Cour brillante des Hamdanides au Xe siècle, rendez-vous des poètes."),
  amid:       place("Diyarbakır", "Turquie", 37.91, 40.23, 12, 13, "L'ancienne Âmid, où travaille al-Jazarî à la cour artukide."),
  cordoue:    place("Cordoue", "Espagne", 37.89, -4.78, 8, 13, "Capitale d'al-Andalus, célèbre pour ses bibliothèques, ses juristes et ses médecins."),
  fes:        place("Fès", "Maroc", 34.03, -5.00, 9, 15, "Ville de la Qarawiyyîn, pôle intellectuel du Maghreb."),
  palerme:    place("Palerme", "Italie", 38.12, 13.36, 10, 12, "Cour normande de Sicile, où se croisent savoirs arabes, grecs et latins."),
  rayy:       place("Rayy", "Iran", 35.59, 51.43, 8, 11, "Grande ville du nord de l'Iran, près de l'actuelle Téhéran."),
  nichapour:  place("Nichapour", "Iran", 36.21, 58.80, 9, 13, "Métropole savante du Khorassan."),
  boukhara:   place("Boukhara", "Ouzbékistan", 39.77, 64.42, 9, 11, "Grand centre de la Transoxiane, lié au hadith et aux sciences."),
  samarcande: place("Samarcande", "Ouzbékistan", 39.65, 66.96, 8, 15, "Carrefour des routes de la soie, connu pour son papier puis son observatoire."),
  ghazni:     place("Ghazni", "Afghanistan", 33.55, 68.42, 10, 12, "Capitale des Ghaznévides, où al-Bîrûnî passe de longues années.")
};
