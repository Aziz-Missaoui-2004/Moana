// Marks for the partners listed in src/content/partenaires. They are drawn for the site, never the partners'
// real logos; the board picks one per partner in the editor.
export type PartnerMark = "star" | "arch" | "circle" | "diamond" | "waves" | "triangle" | "columns" | "note" | "leaf";

// Simple marks in a 24-unit box, drawn with a stroke in the current colour.
export const partnerMarks: Record<PartnerMark, string> = {
  star: `<rect x="5" y="5" width="14" height="14"/><rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)"/>`,
  arch: `<path d="M5 21 V11 A7 7 0 0 1 19 11 V21 Z"/>`,
  circle: `<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>`,
  diamond: `<path d="M12 3 L21 12 L12 21 L3 12 Z"/><path d="M12 8 L16 12 L12 16 L8 12 Z"/>`,
  waves: `<path d="M3 9 q3 -3 6 0 t6 0 t6 0"/><path d="M3 15 q3 -3 6 0 t6 0 t6 0"/>`,
  triangle: `<path d="M12 4 L21 20 H3 Z"/>`,
  columns: `<path d="M12 3 L21 8 H3 Z"/><path d="M6 8 V18 M10 8 V18 M14 8 V18 M18 8 V18"/><path d="M3 21 H21"/>`,
  note: `<path d="M9 18 V6 L19 4 V16"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>`,
  leaf: `<path d="M5 19 C5 10 11 5 19 5 C19 13 14 19 5 19 Z"/><path d="M5 19 L13 11"/>`,
};
