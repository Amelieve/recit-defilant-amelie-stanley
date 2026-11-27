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

// Charge les projets depuis le fichier JSON
async function loadChapter() {
    const response = await fetch('./data/data.json');
    const projects = await response.json();
    return projects;
}
// Crée les différentes sections de la page du projet
function createChapter(chapter) {
    const projectUrl = `01_projet.html?project=${encodeURIComponent(chapter.name || chapter.title)}`;
 
    return `
 
           <section class="chapitre" id="simpsons">
        <div>
            <h2>"${chapter.title}"</h2>
            <h3>"${chapter.texte_01}"</h3>
            <div class="animation_simpsons">
                <img class="simpsons" src="${chapter.image_tele_simpsons}" alt="Ecran_simpsons">
                <img class="ecran_noir" src="${chapter.tele_noir}" alt="Ecran_noir">
                <div class="description_simpsons">
                    <p>${chapter.texte_description}</p>
                </div>
                <img class="television" src="${chapter.tele}" alt="Télévision">
            </div>
        </div>
    </section>
    `;
}
// Fonction qui initalise la page du projet
async function init() {
// Cherche l'élément HTML dans lequel le contenu du projet sera affiché
    const grid = document.querySelector('.projects-grid');
// Récupère tous les projets du fichier JSON
    const projects = await loadProjects();
 
    grid.innerHTML = projects
        .map(chapter => createChapter(chapter))
        .join('');
}
 
// Lance le programme
init();
 
 
