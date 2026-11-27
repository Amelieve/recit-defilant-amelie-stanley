// js/main.js
// Un module par chapitre, dans l'ordre du récit
import "./chapitres/ch-01.js";
import "./chapitres/ch-02.js";
import "./chapitres/ch-03.js";
import "./chapitres/ch-04.js";
import "./chapitres/ch-05.js";
import "./chapitres/ch-06.js";
// ... un import par chapitre

import { createNavigation } from "./navigation.js";

gsap.registerPlugin(ScrollTrigger);

const listeChapitres = document.querySelectorAll(".chapitre");


const tableauChapitres = Array.from(listeChapitres).map((section) => ({
    id: section.id,
    titre: section.querySelector("h2").textContent
}));


window.nav = createNavigation(tableauChapitres);
