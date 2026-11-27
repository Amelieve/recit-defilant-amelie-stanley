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
  const foule = gsap.timeline();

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
