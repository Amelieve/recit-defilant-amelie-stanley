// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du chapitre sous le <h2> : le texte et le média.
export function createMedia(chapter) {
  // Un point de départ : un <p> par paragraphe de chapter.texte.
  // Texte et images en alternance? Voir plus haut, dans les données.
  
  //const paragraphs = chapter.texte.map((p) => `<p>${p}</p>`).join("");

  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
      <h3>"${chapter.texte_01}"</h3>
            <div class="animation_simpsons">
                <img class="simpsons" src="${chapter.image_tele_simpsons}" alt="Ecran_simpsons">
                <img class="ecran_noir" src="${chapter.tele_noir}" alt="Ecran_noir">
                <div class="description_simpsons">
                    <p>${chapter.texte_description}</p>
                </div>
                <img class="television" src="${chapter.tele}" alt="Télévision">
            </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
const tele = gsap.timeline({
scrollTrigger: { 
    trigger: ".animation_simpsons",
    start: "top top",
    end: "+=200%",
    pin: true,
    markers: true,
    scrub: 1,
  },
});
tele.fromTo(".ecran_noir", {
    opacity: 1,
}, {
    opacity: 0,
    duration: 1,
    ease: "linear",
})
}
