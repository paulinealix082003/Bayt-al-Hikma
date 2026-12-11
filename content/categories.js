/* Données de Bayt al-Hikma. Catalogue établi d'après la « Sélection bibliographique » du projet.
   - Dates en ère commune ; "v." = approximative.
   - Les éditions, prix et couvertures sont FICTIFS (aucun ISBN ni éditeur réel).
   - Contenu historique à vérifier avant mise en ligne (voir README). */
"use strict";

const CATEGORIES = {
  croyance: { label: "Croyance et méthodologie",     color: "#183B32", ar: "العقيدة" },
  qayyim:   { label: "Œuvres d'Ibn al-Qayyim",       color: "#3E5A2A", ar: "ابن القيم" },
  coran:    { label: "Coran et exégèse",             color: "#155A63", ar: "علوم القرآن" },
  hadith:   { label: "Hadith et ses sciences",       color: "#6B4A24", ar: "الحديث" },
  fiqh:     { label: "Jurisprudence",                color: "#29231F", ar: "الفقه" },
  histoire: { label: "Histoire, biographies et géographie", color: "#722F38", ar: "التاريخ" },
  lettres:  { label: "Poésie, littérature et langue", color: "#5A2A52", ar: "الأدب" },
  sciences: { label: "Mathématiques, médecine et sciences", color: "#1F3A52", ar: "العلوم" },
  societe:  { label: "Société et gouvernance",       color: "#8A4B22", ar: "السياسة" }
};
