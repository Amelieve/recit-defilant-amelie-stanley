// js/main.js
// Un module par chapitre, dans l'ordre du récit
import "./chapitres/ch-01.js";
import "./chapitres/ch-02.js";
import "./chapitres/ch-03.js";
import "./chapitres/ch-04.js";
import "./chapitres/ch-05.js";
import "./chapitres/ch-06.js";
import { createProgressBar } from "./progression.js";
// ... un import par chapitre

import { createNavigation } from "./navigation.js";
window.progress = createProgressBar();


gsap.registerPlugin(ScrollTrigger);

chapterModules.forEach((chapterModule) => {
  if (typeof chapterModule.animate === "function") {
    chapterModule.animate(document.body);
  }
});


const listeChapitres = document.querySelectorAll(".chapitre");


const tableauChapitres = Array.from(listeChapitres).map((section) => ({
    id: section.id,
    titre: section.querySelector("h2").textContent
}));


window.nav = createNavigation(tableauChapitres);
