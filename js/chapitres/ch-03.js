gsap.registerPlugin(ScrollTrigger);

gsap.fromTo(".production_person:first-child div, .production_person:first-child img", {
  x: 220,
}, {
  x: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".production_people",
    start: "top 85%",
    end: "bottom 25%",
    scrub: 1,
  },
});

gsap.fromTo(".production_person:last-child div, .production_person:last-child img", {
  x: -220,
}, {
  x: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".production_people",
    start: "top 85%",
    end: "bottom 25%",
    scrub: 1,
  },
});

gsap.fromTo(".vetement_transition img", {
  x: 0,
  xPercent: -200,
  yPercent: -50,
  rotation: 0,
}, {
  x: "100vw",
  xPercent: 0,
  yPercent: -50,
  rotation: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".production_gallery",
    start: "top bottom",
    end: "top 20%",
    scrub: 1,
    invalidateOnRefresh: true,
  },
});