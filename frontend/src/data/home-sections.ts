import { showReviewContent } from "./review-mode";
import oud from "../assets/event-demos/oud.png";
import projection from "../assets/event-demos/projection.png";
import mosaicDance from "../assets/event-demos/mosaic-dance.png";
import audience from "../assets/event-demos/audience.png";

// Demo content for the proposed home sections. Shown only in review mode until the board supplies real data.

export const demoFormats = showReviewContent ? [
  { title: "Ateliers", summary: "Apprendre un geste en petit groupe : un instrument, une recette, une écriture.", image: oud },
  { title: "Projections", summary: "Un film du monde arabe sur grand écran, puis on en parle ensemble.", image: projection },
  { title: "Scène", summary: "Danse, musique et talents étudiants partagés devant le public du campus.", image: mosaicDance },
] : [];

export const demoHighlight = showReviewContent ? {
  title: "Retour sur Moana Got Talent",
  story: "Une soirée où les étudiantes et étudiants ont présenté chant, danse et poésie sur une même scène.",
  figures: [
    { value: "30", label: "artistes sur scène" },
    { value: "200", label: "spectateurs" },
  ],
  quote: undefined as string | undefined,
  image: audience,
  note: "Chiffres issus d’un témoignage, à confirmer. Photo de démonstration. Citation à recueillir auprès d’une personne présente.",
} : undefined;

export const arabicSaying = showReviewContent ? {
  arabic: "اليد الواحدة لا تصفّق",
  translation: "Une seule main n’applaudit pas.",
  source: "Proverbe arabe",
  note: "Proposition à valider par le bureau.",
} : undefined;
