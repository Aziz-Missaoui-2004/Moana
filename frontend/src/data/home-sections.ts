import { showReviewContent } from "./review-mode";
import oud from "../assets/event-demos/oud.png";
import projection from "../assets/event-demos/projection.png";
import mosaicDance from "../assets/event-demos/mosaic-dance.png";
import audience from "../assets/event-demos/audience.png";
import mintTea from "../assets/event-demos/mint-tea.jpg";

// Demo content for the proposed home sections. Shown only in review mode until the board supplies real data.

export const demoFormats = showReviewContent ? [
  { title: "Ateliers", arabic: "ورشة", summary: "Apprendre un geste en petit groupe : un instrument, une recette, une écriture.", image: oud },
  { title: "Projections", arabic: "سينما", summary: "Un film du monde arabe sur grand écran, puis on en parle ensemble.", image: projection },
  { title: "Scène", arabic: "مسرح", summary: "Danse, musique et talents étudiants partagés devant le public du campus.", image: mosaicDance },
] : [];

export const demoHighlight = showReviewContent ? {
  // Non-breaking spaces keep the event name on one line.
  title: "Retour sur Moana\u00a0Got\u00a0Talent",
  story: "Une soirée où les étudiantes et étudiants ont présenté chant, danse et poésie sur une même scène.",
  figures: [
    { value: "30", label: "artistes sur scène" },
    { value: "200", label: "spectateurs" },
  ],
  quote: undefined as string | undefined,
  image: audience,
  // Crop of the portrait photo in the 4:5 frame: width and left in % of the frame width, top in % of its height. Keep the sharp faces, drop the blurred shoulder in front.
  crop: { width: 147, left: -47, top: -39 },
  note: "Chiffres issus d’un témoignage, à confirmer. Photo de démonstration. Citation à recueillir auprès d’une personne présente.",
} : undefined;

// Photo beside the membership call. Demo until the board supplies a real, authorised photo of members together.
export const joinPhoto = showReviewContent ? {
  image: mintTea,
  note: "Photo de démonstration",
} : undefined;

// Fictional partner logos for the scrolling band. Invented names and marks, shown only in review mode
// until the board confirms real partners and their permission to use each logo.
export type PartnerMark = "star" | "arch" | "circle" | "diamond" | "waves" | "triangle";

export const demoPartners = showReviewContent ? [
  { name: "Dar Zitoun", mark: "arch" as PartnerMark },
  { name: "Ciné Sable", mark: "triangle" as PartnerMark },
  { name: "Atlas Livres", mark: "circle" as PartnerMark },
  { name: "Café Qahwa", mark: "waves" as PartnerMark },
  { name: "Maison Yasmine", mark: "star" as PartnerMark },
  { name: "Nour & Co", mark: "diamond" as PartnerMark },
] : [];
