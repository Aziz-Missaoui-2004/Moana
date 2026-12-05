import { showReviewContent } from "./review-mode";
import auditorium from "../assets/event-demos/auditorium.png";
import oud from "../assets/event-demos/oud.png";
import mintTea from "../assets/event-demos/mint-tea.jpg";
import audience from "../assets/event-demos/audience.png";
import projection from "../assets/event-demos/projection.png";

// Gallery photos, in display order. The layout repeats in groups of five: one wide photo across both
// columns, then four photos staggered in two columns. Demo photos only show in review mode until the
// board supplies event photos with the consent of the people who can be recognised.
export const galleryPhotos = showReviewContent ? [
  { image: auditorium, alt: "Une grande salle comble pendant une conférence", caption: "Une salle comble" },
  { image: oud, alt: "Un oud vu de face, avec sa rosace ajourée", caption: "Atelier oud" },
  { image: mintTea, alt: "Un verre de thé à la menthe vu du dessus", caption: "Thé à la menthe" },
  { image: audience, alt: "Un public attentif assis dans un amphithéâtre", caption: "Le public" },
  { image: projection, alt: "Des spectateurs face à un écran pendant une projection", caption: "Projection" },
] : [];

export const galleryNote = "Photos de démonstration, en attendant les photos des événements MOANA.";
