// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du chapitre sous le <h2> : le texte et le média.
export function createMedia(chapter) {
   return `
      <h2>"${chapter.title}"</h2>
        <div class="animation_bilboard">
            <div class="bilboard">
                <img class="ecriture_calme" src="${chapter.ecriture_calme}" alt="calme">
                <img class="ecriture_inquiet" src="${chapter.ecriture_inquiet}" alt="inquiet">
                <img class="ecriture_panique" src="${chapter.ecriture_panique}" alt="panique">
            </div>
            <div class="description_promotion">
                <p>${chapter.texte_description}</p>
            </div>
            <div class="description_promotion_02">
                <p>${chapter.texte_description_02}</p>
            </div>
            </div>
        <div class="telephone">
            <div class="nikki_sang">
                <img src="${chapter.nikki_sang}" alt="Nikki sang">
            </div>
            <div class="description_promotion_03">
                <p>${chapter.texte_description_03}</p>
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

// constante pour les animations du bilboard
const bilboard = gsap.timeline({
scrollTrigger: {
        trigger: ".animation_bilboard",
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: 1,
  },
});

// animation du texte
bilboard.fromTo(".description_promotion", {
    rotation: -15,
    x: -200,
    translateY: -15,
    opacity: 0,
}, {
    rotation: 0,
    x: 0,
    translateY: 0,
    opacity: 1,
})
// animation du l'ecrtiture du bilboard
.fromTo(".ecriture_inquiet", {
    opacity: 0,
}, {
    opacity: 1,
    ease: "none",
})
// animation du texte
.fromTo(".description_promotion_02", {
    rotation: 15,
    x: 200,
    translateY: 15,
    opacity: 0,
}, {
    rotation: 0,
    x: 0,
    translateY: 0,
    opacity: 1,
})
// animation du l'ecrtiture du bilboard
.fromTo(".ecriture_panique", {
    opacity: 0,
}, {
    opacity: 1,
    ease: "none",
});

}

