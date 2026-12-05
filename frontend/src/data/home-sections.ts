import { showReviewContent } from "./review-mode";
import oud from "../assets/event-demos/oud.png";
import projection from "../assets/event-demos/projection.png";
import mosaicDance from "../assets/event-demos/mosaic-dance.png";
import auditorium from "../assets/event-demos/auditorium.png";
import audience from "../assets/event-demos/audience.png";
import mintTea from "../assets/event-demos/mint-tea.jpg";

// Demo content for the proposed home sections. Shown only in review mode until the board supplies real data.

export const demoFormats = showReviewContent ? [
  { title: "Ateliers", summary: "Apprendre un geste : un instrument, une recette, une écriture.", rhythm: "Plusieurs fois par semestre", image: oud },
  { title: "Stands sur le campus", summary: "Henné, thé à la menthe et rencontres entre deux cours.", rhythm: "Chaque semestre", image: mintTea },
  { title: "Projections", summary: "Un film du monde arabe, puis on en parle ensemble.", rhythm: "Une fois par semestre", image: projection },
  { title: "Scène", summary: "Danse, musique et talents étudiants devant le public.", rhythm: "Une fois par an", image: mosaicDance },
  { title: "Rencontres", summary: "Contes, poésie et invités pour écouter et échanger.", rhythm: "Plusieurs fois par an", image: auditorium },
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
