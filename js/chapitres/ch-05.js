export function createMedia(chapter) {
  return `ddd5555`;
}

const bilboard = gsap.timeline({
scrollTrigger: {
    trigger: ".animation_bilboard",
    end: "+=200%",
    pin: true,
    markers: true,
  },
});
bilboard.fromTo(".ecriture_inquiet", {
    opacity: 0,
}, {
    opacity: 1,
    duration: 1,
    ease: "linear",
})
bilboard.fromTo(".ecriture_panique", {
    opacity: 0,
}, {
    opacity: 1,
    duration: 1,
    ease: "linear",
})
