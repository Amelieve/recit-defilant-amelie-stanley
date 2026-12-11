export function createNavigation(chaptersArr) {
  return Vue.createApp({
    //trouve les chapitres et le index est pour voir quel chapitre est selectionné
    data() {
      return {
        chapters: chaptersArr,
        activeChapterIndex: 0,
      };
    },
    //sa va au chapitre selectionné et sa regarde si le reduced motion est activé
    methods: {
      goTo(id) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce",
        ).matches;
        //sa scroll la page jusqu'a la section choisi
        document.getElementById(id).scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
        });
      },
      //sa détecte automatiquement la page qu'on est dessus
      updateActive() {
        const middle = window.innerHeight / 2;
        this.chapters.forEach((chapter, index) => {
          const section = document.getElementById(chapter.id);
          if (section.getBoundingClientRect().top <= middle) {
            this.activeChapterIndex = index;
          }
        });
      },
    },
        mounted() {
    // À chaque scroll, le navigateur appelle updateWidth
    window.addEventListener("scroll", this.updateActive, {
      passive: true
    } );
    // Et une première fois tout de suite : sinon, width reste à 0
    this.updateActive();
  },
 
  }).mount("#navigation");
}
 