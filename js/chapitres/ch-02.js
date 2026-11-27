gsap.registerPlugin(ScrollTrigger);

const tele = gsap.timeline({
scrollTrigger: { 
    trigger: ".animation_simpsons",
    start: "top top",
    end: "+=200%",  
    pin: true,
    markers: true,
  },
});
tele.fromTo(".ecran_noir", {
    opacity: 1,
}, {
    opacity: 0,
    duration: 1,
    ease: "linear",
})