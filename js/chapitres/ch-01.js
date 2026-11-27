gsap.registerPlugin(ScrollTrigger);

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
    }
});


export function createMedia(chapter) {
  return `<h3>"${chapter.texte_01}"</h3>
            <div class="animation_simpsons">
                <img class="simpsons" src="${chapter.image_tele_simpsons}" alt="Ecran_simpsons">
                <img class="ecran_noir" src="${chapter.tele_noir}" alt="Ecran_noir">
                <div class="description_simpsons">
                    <p>${chapter.texte_description}</p>
                </div>
                <img class="television" src="${chapter.tele}" alt="Télévision">
            </div>`;
}
