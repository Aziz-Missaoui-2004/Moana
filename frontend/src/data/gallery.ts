import { showReviewContent } from "./review-mode";
import auditorium from "../assets/event-demos/auditorium.png";
import oud from "../assets/event-demos/oud.png";
import mintTea from "../assets/event-demos/mint-tea.jpg";
import audience from "../assets/event-demos/audience.png";
import projection from "../assets/event-demos/projection.png";

// Gallery photos with the date they were taken (not shown on the page). The page decides where each photo
// goes from its date and its proportions, so the order here does not matter. Demo photos only show in review
// mode until the board supplies event photos with the consent of the people who can be recognised.
export const galleryPhotos = showReviewContent ? [
  { image: auditorium, alt: "Une grande salle comble pendant une conférence", caption: "Une salle comble", date: "2026-11-05" },
  { image: oud, alt: "Un oud vu de face, avec sa rosace ajourée", caption: "Atelier oud", date: "2025-11-20" },
  { image: mintTea, alt: "Un verre de thé à la menthe vu du dessus", caption: "Thé à la menthe", date: "2026-10-20" },
  { image: audience, alt: "Un public attentif assis dans un amphithéâtre", caption: "Le public", date: "2026-10-22" },
  { image: projection, alt: "Des spectateurs face à un écran pendant une projection", caption: "Projection", date: "2026-11-05" },
] : [];

export const galleryNote = "Photos de démonstration, en attendant les photos des événements MOANA.";
