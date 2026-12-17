// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du chapitre sous le <h2> : le texte et le média.
export function createMedia(chapter) {
    return `
        <div class="animation_cinema">
            <img class="calque ecran proche" src="${chapter.ecran}" alt="Ecran">
            <img class="calque corps loin" src="${chapter.nikki_corp}" alt="Nikki_corps">
            <img class="calque tete loin" src="${chapter.nikki_tete}" alt="Nikki_tete">
            <div class="calque description_accueil">
                <p>
                   ${chapter.texte_description}
                </p>
            </div>
            <img class="calque cinema proche" src="${chapter.cinema}" alt="Cinema">
            <img class="calque foule_loin loin" src="${chapter.foule_loin}" alt="Foule loin">
            <img class="calque foule_centre centre" src="${chapter.foule_centre}" alt="Foule cente">
            <img class="calque foule_proche proche" src="${chapter.foule_proche}" alt="Foule proche">
            </div>
            <div class="rotten_tomato">
                <div class="description_accueil_02">
                    <p>
                       ${chapter.texte_description_02}
                       <span id="text_scramble">93%!</span>
                    </p>
                    </div>
                    <div class="tomate">
                        <img class="tomate_image" src="${chapter.tomate}" alt="tomate">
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

// constante pour les animations de la foule et l'animation de Nikki
const foule = gsap.timeline({
    scrollTrigger: {
        trigger: ".animation_cinema",
        start: "top top",
        },
    });

// constante pour les animation de la tomate
const tomato = gsap.timeline({
    scrollTrigger: {
        trigger: ".rotten_tomato",
        start: "top top",
        end: "0",
         scrub: 1,
        },
    });

// constante pour l'animation du gsap text scramble
const pourcentage = gsap.timeline({
    id: "text_scramble",
    defaults: {ease: "linear"},
    scrollTrigger: {
        trigger: ".rotten_tomato"
        },
    });

// animation du texte et de la tomate qui arrivent dans l'écran
tomato.fromTo(".description_accueil_02", {
    y: 600,
    opacity: 0,
}, {
    y: -20,
    opacity: 1,
    duration: 0.2,
})
.fromTo(".tomate", {
    y: 600,
    scale: 2,
    opacity: 0,
  }, {
    y: 0,
    scale: 1,
    opacity: 1,
    duration: 1,
  });

// idle animation de la tomate qui bouge
gsap.fromTo(".tomate", {
    scale: 1,
    rotation: -2,
}, {
    scale: 1.1,
    rotation: 2,
    duration: 1,
    repeat: -1,
    yoyo: true,
    repeatDelay: 0,
});

// animation gsap text scramble
pourcentage.from("#text_scramble", {
    scrambleText: { text: "93%", chars: "0123456789"},
    duration: 2
})

//animation de la foule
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

//animation de Nikki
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

