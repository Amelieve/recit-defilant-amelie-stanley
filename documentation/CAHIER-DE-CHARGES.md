# Cahier de charges : [Titre du récit]

**Équipe** : Amélie Veilleux, Stanley Olivier Vital

**Thème** : Conception du film Obsession

**Brainstorm FigJam** :(https://www.figma.com/board/bOYznR2eTK2fwSUVa2fyE9/Untitled?node-id=0-1&t=05kNhzqu46mebsUT-1)

**Storyboard Figma** : [lien]

## 1. Le concept

Notre récit raconte la conception complète du film Obsession de Curry Barker, de l'idée originale à la réaction du public. En plongeant l'utilisateur dans cette univers épeurant, nous partons de la base pour ensuite comprendre comment ce film a été crée et d'où vient toute l'amour pour ce film. Le but est simplement d'informé le public pour mieux comprendre l'incroyable histoire de cette création. 

**En une phrase** : La conception complète du film Obsession pour mieux comprendre toute la folie sur ce film.

## 2. Le storyboard

[Le lien Figma, et 2 ou 3 phrases sur le déroulement général : comment le récit commence, où est le point culminant, comment il se termine.]

## 3. Les chapitres

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | Obsession |Introduction du film : Date de sortie, créateur, etc. | Le titre apparaît avec l'animation d'un "One wish Willow" qui craque | Scène bloqué | Image vectoriel, 4 calques | Amélie |
| 2 | Treehouse of Horror II |D'ou vient l'idée du film | Télé qui s'allume | Scroll Trigger | Image vectoriel + Internet, 2 calques | Stanley |
| 3 |  | Production ( Maquillage, casting, etc. ) | Scène de Nikki dans le coin | IntersectionObserver | 1 calque | Amélie |
| 4 |  | Tournage | Vieille caméra avec "strip" qui se déroule | CSS en défilement | 4 calques | Amélie |
| 5 | 724-876-9554 | Promotion du film | Texte dans le fond qui s'empire (comme leur publicité) | CSS en défielement | Plusieurs calques | Stanley |
| 6 | 93% | Accueil du public | Public qui regarde un film | Scroll Trigger | Plusieurs calques | Stanley |


Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres 2, 5 et 6 | Stanley | Contenu, intégration, animations |
| Chapitres 1, 3 et 4 | Amélie | Contenu, intégration, animations |
| Média animable 1 : [format] | Amélie | Préparation et intégration |
| Média animable 2 : [format] | Stanley | Préparation et intégration |
| Composant Vue : Barre de progression | Amélie | |
| *Fetch* externe et dataviz | Amélie | |
| Chargement des chapitres (JSON) | Stanley | |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble | |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": 1,
  "titre": "La forêt s'éveille",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/foret-fond.webp", "alt": "..." }
  ]
}
```

[Ajoutez ou retirez des propriétés selon vos besoins, et expliquez en 1 ou 2 phrases vos choix.]

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : 6
- **Genre de données souhaitées** : [ex. la température heure par heure dans une ville]
- **Ce qu'elles racontent dans le récit** : [1 ou 2 phrases]
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| | | | | |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : Github
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Vos prochaines étapes (d'ici le mer. 28 oct.)

Ce que chacun aura fait d'ici le cours du mer. 28 oct. : 2 ou 3 lignes par personne, sans code. Ex. trouver ou produire les images sources de ses chapitres, commencer à préparer son média animable, écrire le texte d'un chapitre.

**Amélie**

- Finir un média (chapitre 1) et commencer les autres
- Trouver informations de production et tournage
- Commencer les textes avec les informations trouvés

**Stanley**

- Finir un média (chapitre 5) et commencer les autres
- Commencer le texte (chapitre 2) 


## 10. Les risques et le plan B

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]
