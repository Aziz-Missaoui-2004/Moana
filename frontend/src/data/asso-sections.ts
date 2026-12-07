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
  { name: "Membre 1", role: "Présidente", lead: true },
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
