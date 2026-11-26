export function createMedia(chapter) {
  // Un point de départ : un <p> par paragraphe de chapter.texte.
  // Texte et images en alternance? Voir plus haut, dans les données.
  const paragraphs = chapter.texte.map((p) => `<p>${p}</p>`).join("");

  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    ${paragraphs}
    <div class="foret"></div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
  gsap.fromTo(".production_person:first-child div, .production_person:first-child img", {
  x: 220,
}, {
  x: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".production_people",
    start: "top 85%",
    end: "bottom 25%",
    scrub: 1,
  },
});

gsap.fromTo(".production_person:last-child div, .production_person:last-child img", {
  x: -220,
}, {
  x: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".production_people",
    start: "top 85%",
    end: "bottom 25%",
    scrub: 1,
  },
});

gsap.fromTo(".vetement_transition img", {
  x: 0,
  xPercent: -100,
  yPercent: -50,
  rotation: 0,
}, {
  x: "100vw",
  xPercent: 0,
  yPercent: -50,
  rotation: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".production_gallery",
    start: "top bottom",
    end: "top 20%",
    scrub: 1,
    invalidateOnRefresh: true,
  },
});
}

