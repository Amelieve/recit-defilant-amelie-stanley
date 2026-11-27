
export function createMedia(chapter) {
  return `dddd666`;
}

const foule = gsap.timeline({
scrollTrigger: {
    trigger: ".animation_cinema",
    start: "top top",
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

