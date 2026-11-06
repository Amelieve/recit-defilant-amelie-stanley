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