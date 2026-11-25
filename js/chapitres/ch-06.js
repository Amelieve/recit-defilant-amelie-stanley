

const foule = gsap.timeline({
  repeat: -1,
  repeatDelay: 1,
});

foule.fromTo(".foule_loin", {
    rotation: 0.3,
}, {
    rotation: -2,
    duration: 3,
    ease: "sine.inOut",
})
.fromTo(".foule_centre", {
    rotation: -4,
}, {
    rotation: 4,
    duration: 3,
    ease: "sine.inOut",
}, "<")
.fromTo(".foule_proche", {
    rotation: 1,
}, {
    rotation: -1,
    duration: 3,
    ease: "sine.inOut",
}, "<");