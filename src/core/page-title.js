/* Titre des grandes pages et page « À propos ». */
"use strict";

const pageTitle = (title, subtitle) => `<header class="page-title"><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></header>`;
