// js/main.js
// Un module par chapitre, dans l'ordre du récit
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import { createProgressBar } from "./progression.js";
// ... un import par chapitre

import { createNavigation } from "./navigation.js";
window.progress = createProgressBar();


gsap.registerPlugin(ScrollTrigger);

const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06];


const listeChapitres = document.querySelectorAll(".chapitre");


const tableauChapitres = Array.from(listeChapitres).map((section) => ({
  id: section.id,
  titre: section.querySelector("h2").textContent
}));


window.nav = createNavigation(tableauChapitres);

// Charge les projets depuis le fichier JSON
async function loadChapters() {
  const response = await fetch('./data/data.json');
  const chapters = await response.json();
  return chapters;
}
// Crée les différentes sections de la page du projet
function createChapter(chapter, chapterModules) {
  const chaptertUrl = `index.html?project=${encodeURIComponent(chapter.name || chapter.title)}`;
  // const media = chapterModules.createMedia(chapter);

  return `
 
    <section class="chapitre" id="${chapter.id}">
        <div>
            <h2>"${chapter.title}"</h2>
             ${chapterModules.createMedia(chapter)}
        </div>
    </section>
    `;
}
// Fonction qui initalise la page du projet
async function init() {
  // Cherche l'élément HTML dans lequel le contenu du projet sera affiché
  const recit = document.querySelector('#recit');
  // Récupère tous les projets du fichier JSON
  const chapters = await loadChapters();

  console.table(chapters);

  chapters.forEach((chapter) => {
    console.log(chapter.title);
  });



  recit.innerHTML = chapters
    .map((chapter, index) => createChapter(chapter, chapterModules[index]))
    .join('');

  chapters.forEach((chapter, index) => {
    if (typeof chapter.animate === "function") {
      chapter.animate(document.body);
    }
  });

  ScrollTrigger.refresh();
}





// Lance le programme
init();



