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
         <div class="tournage_layout">
            <aside class="tournage_rail" aria-hidden="true">
                <img class="tournage_strip_camera" src="${chapter.camera}" alt="">
                <div class="tournage_rail_photos">
                    <img class="tournage_strip strip_01" src="${chapter.photo_01}" alt="">
                    <img class="tournage_strip strip_02" src="${chapter.photo_02}" alt="">
                </div>
            </aside>
            <div class="tournage_content">
                <article class="tournage_histoire">
                    <div class="tournage_copy">
                        <p class="tournage_label">${chapter.coulisse} </p>
                        <p>${chapter.texte_description} </p>
                    </div>
                    <img src="${chapter.tournage_02}" alt="">
                </article>
                <article class="tournage_histoire tournage_histoire">
                    <div class="tournage_copy">
                        <p class="tournage_label">${chapter.coulisse}</p>
                        <p>${chapter.texte_description_02} </p>
                    </div>
                    <img src="${chapter.tournage_04}" alt="">
                </article>
            </div>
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

  const hero = section.querySelector(".tournage_hero");
  const heroFerme = section.querySelector(".tournage_hero_ferme");

  // Changement d'opacité avec un trigger
  gsap.fromTo(heroFerme, {
    opacity:0,
}, {
    opacity:1,
    ease: "none",
    scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: 1,
    }
});
  // Fait apparaitre les images avec un scrolltrigger
  gsap.fromTo(section.querySelector(".strip_01"), {
    opacity: 0,
    y: 50,
  }, {
    opacity: 1,
    y: 0,
    ease: "none",
    scrollTrigger: {
      trigger: section.querySelectorAll(".tournage_histoire"),
      start: "top 75%",
      end: "top 35%",
      scrub: 1,
    },
  });

  gsap.fromTo(section.querySelector(".strip_02"), {
    opacity: 0,
    y: 50,
  }, {
    opacity: 1,
    y: 0,
    ease: "none",
    scrollTrigger: {
      trigger: section.querySelectorAll(".tournage_histoire"),
        // Permet de faire commencer l'animation de celle-ci plus tard
      start: "top 65%",
      end: "top 15%",
      scrub: 1,
    },
  });
}
