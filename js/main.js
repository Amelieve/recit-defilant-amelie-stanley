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
    const response = await fetch('./data/projets.json');
    const projects = await response.json();
    return projects;
}
// Crée les différentes sections de la page du projet
function createChapter(chapter) {
    const projectUrl = `01_projet.html?project=${encodeURIComponent(chapter.name || chapter.title)}`;
 
    return `
 
        <article class="project-card project-card--featured">
 
            <div class="project-visual project-visual--space">
 
                <a
                    href="${projectUrl}"
                    class="project-image-link"
                    aria-label="Voir le projet ${chapter.title}"
                >
                    <img
                        src="${chapter.image}"
                        alt="${chapter.title}"
                        class="project-image"
                    >
                </a>
 
                <span class="project-year">
                    ${chapter.year}
                </span>
 
            </div>
 
            <div class="project-content">
 
                <div class="project-tags">
                ${chapter.category.map(category => `<span>${category}</span>`).join('')}
                </div>
 
                <h1>${chapter.title}</h1>
 
                <p class="project-description">
                    ${chapter.description}
                </p>
 
                <a
                    href="${projectUrl}"
                    class="project-link"
                >
                    Voir le projet <span>→</span>
                </a>
 
            </div>
 
        </article>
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
 
 
