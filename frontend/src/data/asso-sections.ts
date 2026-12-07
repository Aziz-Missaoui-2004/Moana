import { showReviewContent } from "./review-mode";

// Demo content for the proposed sections of the L'asso page. Shown only in review mode until each board
// member fills in the member sheet (docs/templates/member.md) and agrees to appear.

export type BureauMember = {
  name: string;
  role: string;
  /** The president's card stands out from the others. */
  lead?: boolean;
  /** A photo the member agreed to publish; without one, the shared silhouette is shown. */
  photo?: ImageMetadata;
};

export const demoBureau: BureauMember[] = showReviewContent ? [
  { name: "Aïsha", role: "Présidente & Fondatrice", lead: true },
  { name: "Membre 2", role: "Vice-président" },
  { name: "Membre 3", role: "Trésorière" },
  { name: "Membre 4", role: "Secrétaire" },
  { name: "Membre 5", role: "Pôle événements" },
  { name: "Membre 6", role: "Pôle communication" },
  { name: "Membre 7", role: "Pôle partenariats" },
] : [];

export type Pole = {
  name: string;
  /** Arabic name, set in Thuluth as the display line; to be reviewed by an Arabic speaker. */
  arabic: string;
  summary: string;
};

// Musique and Événementiel come from the user; Cinéma and Communication are invented for the layout.
// All descriptions are drafts to confirm with the board.
export const demoPoles: Pole[] = showReviewContent ? [
  { name: "Musique", arabic: "موسيقى", summary: "Répète et joue lors des soirées : oud, percussions, chant, et toutes les voix qui veulent s’essayer." },
  { name: "Événementiel", arabic: "فعاليات", summary: "Imagine les rencontres et les organise, de la réservation de la salle à la dernière chaise rangée." },
  { name: "Cinéma", arabic: "سينما", summary: "Choisit les films du monde arabe et anime la discussion après chaque projection." },
  { name: "Communication", arabic: "تواصل", summary: "Raconte la vie de l’asso : affiches, réseaux sociaux et photos des soirées." },
] : [];

export type Milestone = {
  date: string;
  title: string;
  summary: string;
};

// Only the founding is real (Aïsha, 2023; the day comes from a secondary directory and is still to confirm).
// The other milestones are invented for the layout until the board supplies the dates.
export const demoHistory: Milestone[] = showReviewContent ? [
  { date: "Décembre 2023", title: "Moana voit le jour", summary: "Aïsha et quelques étudiantes et étudiants de l’UGA fondent l’association." },
  { date: "Printemps 2024", title: "Première projection", summary: "Un film du monde arabe sur grand écran, puis un débat dans la salle." },
  { date: "Automne 2024", title: "Les premiers ateliers", summary: "Calligraphie, oud et cuisine, en petits groupes." },
  { date: "Printemps 2025", title: "Moana Got Talent", summary: "La première scène ouverte de l’asso, devant le campus." },
  { date: "Rentrée 2025", title: "L’asso s’organise", summary: "Les pôles se forment pour porter des rencontres plus nombreuses." },
] : [];

export type PresidentWord = {
  text: string;
  name: string;
  role: string;
  year: string;
  /** A portrait she agreed to publish; without one, the shared silhouette is shown. */
  photo?: ImageMetadata;
};

// Placeholder written for the layout: the president writes her own 60 to 80 words and signs them.
export const demoPresidentWord: PresidentWord | undefined = showReviewContent ? {
  text: "Moana est née d’une envie simple : partager ce que la culture arabe a de plus vivant, sans qu’il faille parler arabe pour en profiter. Chaque soirée, chaque atelier, chaque projection est préparé par des étudiantes et des étudiants qui donnent de leur temps. Si tu viens une fois, tu reviendras sûrement. Et si tu as une idée, la porte du bureau est ouverte.",
  name: "Aïsha",
  role: "Présidente & Fondatrice de Moana",
  year: "2025-2026",
} : undefined;
