import { getCollection, type CollectionKey } from "astro:content";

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
