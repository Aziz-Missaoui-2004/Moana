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
