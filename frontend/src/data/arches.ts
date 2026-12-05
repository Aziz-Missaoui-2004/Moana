// Arch outlines drawn for MOANA, used by ArchFrame. Each path sits inside its viewBox with room for a 5px rule.
// Sketches live in design/references/arches/.

export interface Arch {
  viewBox: string;
  path: string;
  /** Photo inset from the outline, in viewBox units: half the rule plus the transparent gap. */
  inset: number;
}

/** Onion arch with shoulders: the doors of the home formats. */
export const onionDoor: Arch = {
  viewBox: "-10 -10 220 320",
  path: "M10 300 V118 Q10 96 32 93 L54 90 C46 68 62 52 82 44 C95 38 100 26 100 6 C100 26 105 38 118 44 C138 52 154 68 146 90 L168 93 Q190 96 190 118 V300 Z",
  inset: 8,
};

/** Horseshoe arch: the circle swells past its jambs before closing in, like a stage opening. Ratio close to 4:5. */
export const horseshoe: Arch = {
  viewBox: "-3 -3 206 256",
  path: "M8 250 V139.2 A100 100 0 1 1 192 139.2 V250 Z",
  inset: 6,
};

/** Plain 4:5 rectangle with the same rule and gap, for a photo that needs its full frame. */
export const rectangle: Arch = {
  viewBox: "-3 -3 206 256",
  path: "M0 0 H200 V250 H0 Z",
  inset: 6,
};
