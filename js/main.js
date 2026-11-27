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
 
           <section class="chapitre" id="simpsons">
        <div>
            <h2>Treehouse of Horror II</h2>
            <h3>Obsession a été un succès monumental, mais d’où est venu l’idée?</h3>
            <div class="animation_simpsons">
                <img class="simpsons" src="assets/image/tele_simpsons.png" alt="Ecran_simpsons">
                <img class="ecran_noir" src="assets/image/tele_noir.png" alt="Ecran_noir">
                <div class="description_simpsons">
                    <p>Curry Barker savait déjà qu'il voulait mettre de l'avant le thème de l'obsession dans un film
                        d'horreur, mais c'est seulement après avoir regardé l'épisode « Treehouse of Horror II » des
                        Simpsons qu'il a trouvé son inspiration. Dans cet épisode, on voit Homer acheter une patte de
                        singe qui peut exaucer des vœux. Curry Barker a alors décidé de mélanger cette idée au thème de
                        l'obsession en remplaçant la patte de singe par le One Wish Willow. </p>
                </div>
                <img class="television" src="assets/image/frame_tele.png" alt="Télévision">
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
 
 
