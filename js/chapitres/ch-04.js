gsap.registerPlugin(ScrollTrigger);

gsap.fromTo(".tournage_hero_ferme", {
    opacity:0,
}, {
    opacity:1,
    ease: "none",
    scrollTrigger: {
        trigger: ".tournage_hero",
        start: "top top",
        end: "+=35%",
        pin: true,
        scrub: 1,
    }
});
