import { getCollection, type CollectionKey } from "astro:content";
import { showReviewContent } from "../data/review-mode";
import { localImage } from "./content";

// Page texts edited by the board (src/content/pages, see src/content.config.ts). Each collection holds one file.

async function only<C extends Extract<CollectionKey, "siteLinks" | "homePage" | "assoPage" | "eventsPage" | "galleryPage" | "partnersPage" | "contactPage">>(collection: C) {
  const [entry] = await getCollection(collection);
  if (!entry) throw new Error(`Missing page texts for ${collection} in src/content/pages.`);
  return entry.data;
}

export const links = await only("siteLinks");
export const home = await only("homePage");
export const asso = await only("assoPage");
export const eventsTexts = await only("eventsPage");
export const gallery = await only("galleryPage");
export const partnersTexts = await only("partnersPage");
export const contact = await only("contactPage");

// Section content with photos. A section or photo marked `demo` only shows on the review site.


const shown = (demo: boolean) => !demo || showReviewContent;

export type SectionPhoto = { image: ImageMetadata; alt: string; demo: boolean };

const photo = (value: { image: string; alt: string; demo: boolean } | undefined, where: string): SectionPhoto | undefined =>
  value && shown(value.demo) ? { image: localImage(value.image, where), alt: value.alt, demo: value.demo } : undefined;

export const heroPhoto = photo(home.heroPhoto, "home hero photo");
export const joinPhoto = photo(home.joinPhoto, "home join photo");
export const missionPhoto = photo(asso.missionPhoto, "association mission photo");
export const stats = home.stats && shown(home.stats.demo) ? home.stats.items : [];

export const formats = home.formats && shown(home.formats.demo) && home.formats.items.length > 0
  ? {
    demo: home.formats.demo,
    items: home.formats.items.map((item, index) => ({ ...item, image: localImage(item.image, `home format ${index + 1}`) })),
  }
  : undefined;

export const highlight = home.highlight && shown(home.highlight.demo)
  ? { ...home.highlight, image: localImage(home.highlight.image, "home highlight photo") }
  : undefined;
