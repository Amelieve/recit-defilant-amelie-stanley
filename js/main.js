// js/main.js
// Un module par chapitre, dans l'ordre du récit
//import * as ch01 from "./chapitres/ch-01.js";
import "./chapitres/ch-02.js";
import "./chapitres/ch-03.js";
import "./chapitres/ch-04.js";
import "./chapitres/ch-05.js";
import "./chapitres/ch-06.js";
 
// ... un import par chapitre


import { createProgressBar } from "./progression.js";
 
const chaptersNodeList = document.querySelectorAll(".chapitre");
 
const chaptersArr = Array.from(chaptersNodeList).map((section) => ({
  id: section.id,                                  // "la-foret"
  titre: section.querySelector("h2").textContent,  // "La forêt"
}));
 
/* Pour la démo seulement : le composant, rangé dans une variable globale,
  accessible dans la console (essayez nav.activeChapterIndex = 2). */
window.progress = createProgressBar();



async function loadProjects() {
    const response = await fetch('./js/main.js');
    const projects = await response.json();
    return projects;
}

// Une section par chapitre : le texte (commun à tous),
// puis le média, créé par le module du chapitre
function createChapter(chapter, chapterModule) {
  // ... les paragraphes (voir « Du JSON aux chapitres », étape 3)
  return `
    <section class="chapitre" id="${chapter.id}">
      <h2>${chapter.titre}</h2>
      ${paragraphs}
      ${chapterModule.createMedia(chapter)}
    </section>
  `;
}

async function init() {
  // 1. Charger les chapitres (voir « Du JSON aux chapitres »)
 // const chapters = await loadChapters();

  // 2. Le HTML de chaque chapitre, avec le module du même rang
 /* const recit = document.querySelector("#recit");
  recit.innerHTML = chapters
    .map((chapter, index) => createChapter(chapter, chapterModules[index]))
    .join("");*/

  // 3. Puis, chaque chapitre anime sa propre section
  /*chapters.forEach((chapter, index) => {
    const section = document.getElementById(chapter.id);
    chapterModules[index].animate(section, chapter);
  });*/
}

init();
