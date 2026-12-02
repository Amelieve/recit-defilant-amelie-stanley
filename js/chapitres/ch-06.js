// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du chapitre sous le <h2> : le texte et le média.
export function createMedia(chapter) {
    return `
    <h2>"${chapter.title}"</h2>
        <div class="animation_cinema">
            <img class="calque ecran proche" src="${chapter.ecran}" alt="Ecran">
            <img class="calque corps loin" src="${chapter.nikki_corp}" alt="Nikki_corps">
            <img class="calque tete loin" src="${chapter.nikki_tete}" alt="Nikki_tete">
            <div class="calque description_accueil">
                <p>
                   "${chapter.texte_description}"
                </p>
            </div>
            <img class="calque cinema proche" src="${chapter.cinema}" alt="Cinema">
            <img class="calque foule_loin loin" src="${chapter.foule_loin}" alt="Foule loin">
            <img class="calque foule_centre centre" src="${chapter.foule_centre}" alt="Foule cente">
            <img class="calque foule_proche proche" src="${chapter.foule_proche}" alt="Foule proche">
        </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
  const foule = gsap.timeline({
scrollTrigger: {
    trigger: ".animation_cinema",
    start: "top top",
    pin: true,
  },
})
  
  foule.fromTo(".foule_loin", {
    rotation: 2,
}, {
    rotation: -2,
    duration: 1,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    repeatDelay: 0,
})
.fromTo(".foule_centre", {
    rotation: -2,
}, {
    rotation: 2,
    duration: 1.5,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    repeatDelay: 0,
}, "<")
.fromTo(".foule_proche", {
    rotation: 1,
}, {
    rotation: -1,
    duration: 2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    repeatDelay: 0,
}, "<")
.fromTo(".tete", {
    rotation: 3,
}, {
    rotation: -6,
    duration: 2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    repeatDelay: 0.3,
}, "<")
.fromTo(".corps", {
    rotation: 1,
}, {
    rotation: -2,
    duration: 2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    repeatDelay: 0.3,
}, "<");


}

