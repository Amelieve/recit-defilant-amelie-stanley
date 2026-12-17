// js/main.js
// Un module par chapitre, dans l'ordre du récit
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import { createProgressBar } from "./progression.js";


const MOVIE_URL = "https://imdb.iamidiotareyoutoo.com/justwatch?q=Obsession&L=en_IN";

async function movieWatch() {
  const response = await fetch(MOVIE_URL);
  if (!response.ok) {
    throw new Error("Film introuvable (" + response.status + ")");
  }
  const data = await response.json();
  console.log("data fetch", data); // d'abord, regardez ce qui arrive
  return data.description[4].offers[0].name; // 7 valeurs
}





// ... un import par chapitre


import { createNavigation } from "./navigation.js";
window.progress = createProgressBar();

// importation des plugins gsap
gsap.registerPlugin(ScrollTrigger);

gsap.registerPlugin(ScrambleTextPlugin);

const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06];

const listeChapitres = document.querySelectorAll(".chapitre");

const tableauChapitres = Array.from(listeChapitres).map((section) => ({
  id: section.id,
  titre: section.querySelector("h2").textContent
}));

// Charge les projets depuis le fichier JSON
async function loadChapters() {
  const response = await fetch('./data/data.json');
  if (!response.ok) {
    throw new Error(`Impossible de charger data/data.json (${response.status})`);
  }
  const chapters = await response.json();
  return chapters;
}
// Crée les différentes sections de la page du projet
function createChapter(chapter, chapterModules) {
  const media = typeof chapterModules.createMedia === "function"
    ? chapterModules.createMedia(chapter)
    : "";

  return `
    <section class="chapitre" id="${chapter.id}">
        <div>
            <h2>${chapter.title}</h2>
            ${media}
        </div>
    </section>
    `;
}
// Fonction qui initalise la page du projet
async function init() {
  // Cherche l'élément HTML dans lequel le contenu du projet sera affiché
  const recit = document.querySelector('#recit');
  try {
    // Récupère tous les projets du fichier JSON
    const chapters = await loadChapters();

    recit.innerHTML = chapters
      .map((chapter, index) => createChapter(
        chapter,
        chapterModules[index] || {}
      ))
      .join('');




    chapters.forEach((chapter, index) => {
      const module = chapterModules[index];
      const section = recit.querySelector(`#${CSS.escape(chapter.id)}`);
      if (module && typeof module.animate === "function") {
        module.animate(section, chapter);
      }
    });

//creation de la navigation
    createNavigation(chapters);
    console.log(chapters);
    
    ScrollTrigger.refresh();
  } catch (error) {
    console.error(error);
    recit.innerHTML = `<p class="erreur">Impossible de charger les informations du récit.</p>`;
  }

  // Mouvement réduit : chaque animation saute à sa fin
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  ScrollTrigger.getAll().forEach((st) => {
    const anim = st.animation;
    st.kill(true, true); // retire le pin, garde l'animation
    if (anim) anim.progress(1); // l'animation saute à sa fin
  });
  // Les animations sans ScrollTrigger (ex. une boucle)
  gsap.globalTimeline.getChildren().forEach((t) => {
    t.progress(1).pause();
  });
}

}





// Lance le programme
init();



