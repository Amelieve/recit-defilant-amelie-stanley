// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du chapitre sous le <h2> : le texte et le média.
export function createMedia(chapter) {
   return `
   <div class="tournage">
     <h2>"${chapter.title}"</h2>
        <div class="tournage_hero">
            <img class="tournage_hero_ouvert" src="${chapter.tournage_03}" >
            <img class="tournage_hero_ferme" src="${chapter.tournage_03_ferme}">
        </div>
        <div class="tournage_content">
            <article class="tournage_histoire">
                <div class="tournage_copy">
                    <p class="tournage_label">${chapter.coulisse} </p>
                    <p>${chapter.texte_description} </p>
                </div>
                <img src="${chapter.tournage_02}">
            </article>
            <article class="tournage_histoire">
                <div class="tournage_copy">
                    <p class="tournage_label">${chapter.coulisse}</p>
                    <p>${chapter.texte_description_02} </p>
                </div>
                <img src="${chapter.tournage_04}">
            </article>
        </div>
        </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")

  // Changement d'opacité avec un trigger
  gsap.fromTo(".tournage_hero_ferme", {
    opacity:0,
}, {
    opacity:1,
    ease: "none",
    scrollTrigger: {
        trigger: ".tournage_hero",
        start: "top top",
        end: "+=3%",
        scrub: 1,
    }
});

}
  



