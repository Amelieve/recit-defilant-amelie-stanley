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




  const tllll = gsap.timeline({
    scrollTrigger: {
      trigger: ".animation_amelie",
      start: "top top",
      end: "+=200%",
      pin: true,
    },
  });

  tllll.fromTo(
    ".wish01",
    {
      rotation: 20,
    },
    {
      rotation: -20,
      duration: 1,
      ease: "linear",
    },
  )
    .fromTo(
      ".wish02",
      {
        rotation: 55,
        opacity: 0,
      },
      {
        rotation: -15,
        opacity: 1,
        duration: 0.5,
        ease: "linear",
      },
      "<",
    )
    .from(".bang", {
      opacity: 0,
      scale: 0.5,
      rotation: -20,
      duration: 0.7,
      ease: "linear",
    });

  gsap.from(".affiche", {
    scrollTrigger: {
      trigger: ".description",
      start: "top 75%",
      toggleAction: "play none none reverse",
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  gsap.fromTo(
    ".description-car",
    {
      xPercent: 120,
    },
    {
      xPercent: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".description",
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: 1,
      },
    },
  );



}

console.log("chapitre 1");




