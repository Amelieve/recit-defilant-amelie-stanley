// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

const MOVIE_URL = "https://imdb.iamidiotareyoutoo.com/justwatch?q=Obsession&L=en_IN";
// Instauration API
async function movieWatch() {
  const response = await fetch(MOVIE_URL);
  // En cas d'erreur
  if (!response.ok) {
    throw new Error("Film introuvable (" + response.status + ")");
  }
  const data = await response.json();
  // Permet d'aller chercher la donné
  const offers = data.description?.[3]?.offers;

  const platforms = Array.isArray(offers)
    ? [...new Set(
      offers
        .map((offer) => typeof offer?.name === "string" ? offer.name.trim() : "")
        .filter(Boolean)
    )].slice(0, 3)
    : [];
    // En cas d'erreur
  if (!platforms.length) {
    throw new Error("Aucune offre de visionnement trouvée pour Obsession.");
  }
  return platforms;
}

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du chapitre sous le <h2> : le texte et le média.
export function createMedia(chapter) {
  // Un point de départ : un <p> par paragraphe de chapter.texte.
  // Texte et images en alternance? Voir plus haut, dans les données.

  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
        <div class="animation_amelie">
            <img class="bang" src="${chapter.image_animation_01}" alt="Bang Image" />
            <img class="wish01" src="${chapter.image_animation_02}" alt="Partie 01 one wish willow" />
            <img class="wish02" src="${chapter.image_animation_03}" alt="Partie 02 one wish willow" />
        </div>
        <div class="description">
            <img class="description-car" src="${chapter.image_voiture}" alt="Voiture">


            <img class="affiche" src="${chapter.image_affiche}" alt="Affiche du film Obsession">

            <div class="textes">

                <h2>${chapter.title}</h2>

                <p class="information">
                    ${chapter.information}
                </p>

            <p class="texte_description">
               ${chapter.texte_description}
            </p>
            <div class="api" aria-live="polite">
                <p>Chargement des options de visionnement...</p>
            </div>
        </div>

        </div>
        <div class="realisateur">
            <div class="texte_realisateur">
                <h2>"${chapter.realisateur}"</h2>
                <p>
                    ${chapter.realisateur_texte}
                </p>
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
  const api = section.querySelector(".api");
  movieWatch()
    .then((platforms) => {
      api.textContent = `Disponible sur : ${platforms.join(", ")}`;
    })
    .catch((error) => {
      console.error("Impossible de charger les options de visionnement.", error);
      api.textContent = "Options de visionnement indisponibles.";
    });
// Animation One Wish Willow avec une timeline
  const tl = gsap.timeline({
scrollTrigger: { 
    trigger: ".animation_amelie",
    start: "top top",
    end: "+=200%",  
    pin: true,
  },
});
tl.fromTo(".wish01", {
  rotation: 20,
}, {
  rotation: -20,
  duration: 1,
  ease: "linear",
})
.fromTo(".wish02", {
  rotation: 55,
  opacity: 0,
}, {
  rotation: -15,
  opacity: 1,
  duration: 0.5,
  ease: "linear",
}, "<")
.from(".bang", {
  opacity: 0,
  scale: 0.5,
  rotation: -20,
  duration: 0.7,
  ease: "linear",
});

gsap.from(".affiche", {
  scrollTrigger:{
    trigger:".description",
    start:"top 75%",
    toggleAction:"play none none reverse",
  },
  x:-100,
  opacity:0,
  duration:1,
  ease:"power3.out",
});
// Slide in de l'auto = change position avec un trigger
gsap.fromTo(".description-car", {
    xPercent: 120,
}, {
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



