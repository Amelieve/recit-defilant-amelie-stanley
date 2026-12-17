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
      <h3 class="intro_simpsons">${chapter.texte_01}</h3>
            <div class="animation_simpsons">
                <img class="simpsons" src="${chapter.image_tele_simpsons}" alt="Ecran_simpsons">
                <img class="ecran_noir" src="${chapter.tele_noir}" alt="Ecran_noir">
                <div class="patte">
                    <img class="patte_simpsons" src="${chapter.patte_simpsons}" alt="Patte">
                </div>
                <div class="description_simpsons">
                    <p>${chapter.texte_description}</p>
                </div>
                <div class="description_simpsons_02">
                    <p>${chapter.texte_description_02}</p>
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

// constante pour l'animation du titre avant la télé
const intro = gsap.timeline({
    scrollTrigger: {
        trigger: "#simpsons",
        start: "top top",
        end: "+=5%",
        skrub: true,
    },
});

// animation du titre avant la télé
intro.fromTo(".intro_simpsons", {
    y: 600,
    opacity: 0,
}, {
    y: 350,
    opacity: 1,
    duration: 0.2,
});

// constante pour les animations de la télé
const tele = gsap.timeline({
scrollTrigger: { 
    trigger: ".animation_simpsons",
    start: "top top",
    end: "+=200%",
    pin: true,
    scrub: 1,
  },
});

// animation de l'écran noir qui disaparait
tele.fromTo(".ecran_noir", {
    opacity: 1,
}, {
    opacity: 0.4,
    duration: 1,
    ease: "linear",
});

// animation du texte
tele.fromTo(".description_simpsons", {
    rotation: -15,
    translateY: -15,
    opacity: 0,
}, {
    rotation: 0,
    translateY: 0,
    opacity: 1,
});

tele.fromTo(".description_simpsons_02", {
    rotation: 15,
    translateY: 15,
    opacity: 0,
}, {
    rotation: 0,
    translateY: 0,
    opacity: 1,
});

// animation de l'image qui arrive dans la télé
tele.fromTo(".patte", {
    x: -500,
}, {
    x: 0,
    duration: 1,
    ease: "linear",
});
}