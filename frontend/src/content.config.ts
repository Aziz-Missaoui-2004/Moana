import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Site content edited by the board through Sveltia CMS (public/admin/config.yml). Each entry is one YAML file,
// so keep the fields below in step with that config. Images are stored as paths under src/assets
// (for example "/uploads/photo.jpg") and resolved by src/lib/content.ts.

/** Entries with `published: false` are drafts or demo content: they only show in review mode. */
const published = z.boolean().default(false);
/** The CMS saves a cleared optional field as "" (or a cleared group as null), so treat both as "not set". */
const blankToUndefined = (value: unknown) => (value === null || (typeof value === "string" && value.trim() === "") ? undefined : value);
const optional = <T extends z.ZodTypeAny>(schema: T) => z.preprocess(blankToUndefined, schema.optional());
const imagePath = z.string().trim().min(1);

const yamlIn = (folder: string) => glob({ pattern: "*.yaml", base: `./src/content/${folder}` });

const members = defineCollection({
  loader: yamlIn("membres"),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    lead: z.boolean().default(false),
    photo: optional(imagePath),
    order: z.number().default(100),
    published,
  }),
});

const poles = defineCollection({
  loader: yamlIn("poles"),
  schema: z.object({
    name: z.string(),
    arabic: z.string(),
    summary: z.string(),
    order: z.number().default(100),
    published,
  }),
});

const history = defineCollection({
  loader: yamlIn("histoire"),
  schema: z.object({
    title: z.string(),
    /** Shown as written, e.g. "Printemps 2024". */
    label: z.string(),
    /** Only orders the milestones, newest first. */
    date: z.coerce.date(),
    summary: z.string(),
    published,
  }),
});

const partners = defineCollection({
  loader: yamlIn("partenaires"),
  schema: z.object({
    name: z.string(),
    /** The partner's own logo, used with their permission. Without it, the name is shown instead. */
    logo: optional(imagePath),
    order: z.number().default(100),
    published,
  }),
});

const events = defineCollection({
  loader: yamlIn("evenements"),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** "18:00"; leave empty when the time is not known yet. */
    time: optional(z.string().regex(/^\d{1,2}:\d{2}$/)),
    venue: optional(z.string()),
    summary: z.string(),
    /** Longer text for the event sheet; the summary stands in when it is empty. */
    details: optional(z.string()),
    /** A path under src/assets or a full https:// address. */
    image: optional(imagePath),
    /** Left empty in the CMS, every subfield is "": treat that as no credit. */
    credit: z.preprocess(
      (value) => (value === null || (value && typeof value === "object" && Object.values(value).every((field) => blankToUndefined(field) === undefined)) ? undefined : value),
      z.object({
        author: z.string(),
        source: z.string().url(),
        license: z.string(),
        licenseUrl: z.string().url(),
      }).optional(),
    ),
    /** The one major event shown in the big block on the home and events pages, past or upcoming. */
    featured: z.boolean().default(false),
    participationUrl: optional(z.string()),
    /** Invented for the layout: the site says so and registration stays closed. */
    demo: z.boolean().default(false),
    published,
  }),
});

const gallery = defineCollection({
  loader: yamlIn("galerie"),
  schema: z.object({
    image: imagePath,
    alt: z.string(),
    caption: z.string(),
    /** When the photo was taken; places it on the page, never shown. */
    date: z.coerce.date(),
    published,
  }),
});

const presidentWord = defineCollection({
  loader: glob({ pattern: "mot-presidente.yaml", base: "./src/content/reglages" }),
  schema: z.object({
    text: z.string(),
    name: z.string(),
    role: z.string(),
    year: z.string(),
    photo: optional(imagePath),
    published,
  }),
});

// Page texts: one YAML file per page in src/content/pages, edited as « Textes des pages » in the editor.
const text = z.string().trim().min(1);
const page = <T extends z.ZodRawShape>(file: string, shape: T) =>
  defineCollection({ loader: glob({ pattern: `${file}.yaml`, base: "./src/content/pages" }), schema: z.object(shape) });

const siteLinks = page("liens", {
  instagram: z.string().url(),
  membership: z.string().url(),
  donation: z.string().url(),
  helloasso: z.string().url(),
  /** Web3Forms access key: the contact form's messages go to the mailbox it was created for. Public by design. */
  contactFormKey: optional(z.string()),
  /** One line per address line. */
  address: text,
  footerTagline: text,
});

/** A photo set by the board. `demo` keeps it to the review site, with a "Photo de démonstration" note. */
const sectionPhoto = z.object({ image: imagePath, alt: z.string().default(""), demo: z.boolean().default(false) });
const figure = z.object({ value: text, label: text });

const homePage = page("accueil", {
  /** A line break starts the title's second line. */
  heroTitle: text,
  heroText: text,
  heroLink: text,
  formatsTitle: text,
  formatsIntro: text,
  joinTitle: text,
  joinText: text,
  joinPerks: z.array(text),
  joinButton: text,
  partnersTitle: text,
  heroPhoto: optional(sectionPhoto),
  /** "MOANA en chiffres". No figures: the band is hidden. */
  stats: optional(z.object({ demo: z.boolean().default(false), items: z.array(figure).default([]) })),
  /** "Nos formats": each row is a title, its Arabic word, one sentence and a photo. */
  formats: optional(z.object({
    demo: z.boolean().default(false),
    items: z.array(z.object({ title: text, arabic: text, summary: text, image: imagePath })).default([]),
  })),
  /** "Retour sur…": one past event told in a few lines, with figures and a photo. */
  highlight: optional(z.object({
    demo: z.boolean().default(false),
    title: text,
    story: text,
    quote: optional(z.string()),
    figures: z.array(figure).default([]),
    image: imagePath,
    /** Shown under the text while the section is a demo. */
    note: optional(z.string()),
    /** Crop of the photo in its frame, in % of the frame (width, left, top). Leave empty for a plain fill. */
    crop: optional(z.object({ width: z.number(), left: z.number(), top: z.number() })),
  })),
  joinPhoto: optional(sectionPhoto),
});

const assoPage = page("asso", {
  missionTitle: text,
  missionSignature: text,
  missionText: text,
  nameTitle: text,
  nameText: text,
  symbols: z.array(z.object({ title: text, text })),
  presidentTitle: text,
  historyTitle: text,
  historyIntro: text,
  polesTitle: text,
  polesIntro: text,
  polesQuestion: text,
  polesButton: text,
  teamTitle: text,
  teamIntro: text,
  missionPhoto: optional(sectionPhoto),
});

const eventsPage = page("evenements", {
  title: text,
  upcomingLabel: text,
  noUpcoming: text,
  announcementsButton: text,
  listTitle: text,
  fullListTitle: text,
  emptyList: text,
  seeAllButton: text,
});

const galleryPage = page("galerie", { title: text, intro: text, empty: text, emptyButton: text });

const partnersPage = page("partenaires", {
  title: text,
  listTitle: text,
  intro: text,
  empty: text,
  proposeQuestion: text,
  proposeButton: text,
});

const contactPage = page("contact", {
  title: text,
  findUsTitle: text,
  faqTitle: text,
  faq: z.array(z.object({ question: text, answer: text })),
});

export const collections = {
  members, poles, history, partners, events, gallery, presidentWord,
  siteLinks, homePage, assoPage, eventsPage, galleryPage, partnersPage, contactPage,
};
