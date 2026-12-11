// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du chapitre sous le <h2> : le texte et le média.
export function createMedia(chapter) {
    return `
     <h2>${chapter.title}</h2>
        <div class="production_cast">
            <div class="production_intro">
                <p class="production_label">Équipe de production</p>
                <h3>${chapter.acteur}</h3>
            </div>
            <div class="production_people">
                <article class="production_person">
                    <img src="${chapter.image_michael}" alt="Michael Johnston">
                    <div class="texte_person">
                        <h4>${chapter.nom_michael}</h4>
                        <p>${chapter.date_michael}</p>
                        <p>"${chapter.texte_michael}"</p>
                    </div>
                </article>
                <article class="production_person">
                    <img src="${chapter.image_inde}" alt="Inde Navarette">
                    <div class="texte_person">
                        <h4>${chapter.nom_inde}</h4>
                        <p>${chapter.date_inde}</p>
                        <p>${chapter.texte_inde}</p>
                    </div>
                </article>
            </div>
        </div>
        <div class="production_gallery">
            <div class="vetement_transition" aria-hidden="true">
                <img src="${chapter.image_vetement}" alt="">
            </div>
            <div class="gallery_fond">
            <div class="production_copy">
                <p class="production_label">Direction artistique</p>
                <h3>${chapter.title_02}</h3>
                <p>Une ambiance sombre et cinématographique, inspirée par les looks et les références visuelles du projet.
                </p>
            </div>
            <div class="gallery_grid">
                <a class="gallery_card gallery_card--moodboard-one" href="#moodboard">
                    <img src="${chapter.moodboard}" alt="Moodboard inspirant du projet">
                </a>
                <a class="gallery_card gallery_card--moodboard-two" href="#moodboard">
                    <img src="${chapter.moodboard_02}" alt="Deuxième moodboard du projet">
                </a>
                <a class="gallery_card gallery_card--makeup-one" href="#maquillage">
                    <img src="${chapter.maquillage_nikki}" alt="Maquillage 01">
                </a>
                <a class="gallery_card gallery_card--makeup-two" href="#maquillage">
                    <img src="${chapter.maquillage_02}" alt="Maquillage 02">
                </a>
            </div>
            </div>
        </div>
 
 
        <div id="maquillage" class="detail_section chapitre">
                <article class="tournage_histoire">
                <div class="tournage_copy">
                    <p>${chapter.texte_description}</p>
                </div>
                <img src="${chapter.maquillage}">
            </article>
            </div>
 
            <div id="moodboard" class="detail_section detail_section--light">
               <article class="tournage_histoire">
                <div class="tournage_copy">
                    <p>${chapter.texte_description_02} </p>
                </div>
                <img src="${chapter.vetement}">
            </article>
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

    // Animation image Michael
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
 // Animation image Inde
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
 // Animation slide vetement = change position
    gsap.fromTo(".vetement_transition img", {
        x: 0,
        xPercent: -100,
        yPercent: -50,
        rotation: 0,
    }, {
        x: "100vw",
        xPercent: 100,
        yPercent: -50,
        rotation: 0,
        ease: "none",
        scrollTrigger: {
            trigger: ".vetement_transition",
            start: "top bottom",
            scrub: 1,
            invalidateOnRefresh: true,
        },
    });
}




