import { getCollection, type CollectionEntry, type CollectionKey } from "astro:content";
import { showReviewContent } from "../data/review-mode";

// Reads the board-edited content (src/content, see src/content.config.ts) in the shape the components use.
// Drafts and demo entries (`published: false`) only show in review mode, like the demo content before them.

async function visible<C extends CollectionKey>(collection: C): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(collection);
  return entries.filter((entry) => (entry.data as { published: boolean }).published || showReviewContent);
}

/** True when the shown entries include content that is not published yet (demo or draft). */
const hasUnpublished = (entries: { data: { published: boolean } }[]) => entries.some(({ data }) => !data.published);

// Every image under src/assets, keyed by its path from that folder: "/uploads/photo.jpg".
const assetImages = import.meta.glob<ImageMetadata>("../assets/**/*.{jpg,jpeg,png,webp,avif,gif,svg}", {
  eager: true,
  import: "default",
});
const imagesByPath = new Map(Object.entries(assetImages).map(([key, image]) => [key.replace(/^\.\.\/assets/, ""), image]));

const isRemote = (path: string) => /^https?:\/\//.test(path);

/** Resolves a stored image path ("/uploads/photo.jpg") to the optimisable image. Fails the build when missing. */
export function localImage(path: string, where: string): ImageMetadata {
  const normalised = "/" + decodeURI(path).replace(/^\/+/, "").replace(/^(frontend\/)?src\/assets\//, "");
  const image = imagesByPath.get(normalised);
  if (!image) throw new Error(`Image not found for ${where}: "${path}". Expected a file in src/assets${normalised}.`);
  return image;
}

/** URL for an <img>: remote addresses pass through, local paths become the built asset URL. */
function imageUrl(path: string, where: string): string {
  return isRemote(path) ? path : localImage(path, where).src;
}

const isoDay = (date: Date) => date.toISOString().slice(0, 10);

/** A link typed without its scheme ("helloasso.com/…") would open as a page of this site: add https://. */
const externalLink = (url?: string) =>
  !url ? "" : /^(https?:|mailto:|#|\/)/i.test(url) ? url : `https://${url}`;
const byOrder = (first: { data: { order: number } }, second: { data: { order: number } }) => first.data.order - second.data.order;

// Association page ---------------------------------------------------------------------------------------

export type BureauMember = { name: string; role: string; lead: boolean; photo?: ImageMetadata };

export const bureau: BureauMember[] = (await visible("members")).sort(byOrder).map(({ id, data }) => ({
  name: data.name,
  role: data.role,
  lead: data.lead,
  photo: data.photo ? localImage(data.photo, `member ${id}`) : undefined,
}));

export type Pole = { name: string; arabic: string; summary: string };

export const poles: Pole[] = (await visible("poles")).sort(byOrder).map(({ data }) => ({
  name: data.name,
  arabic: data.arabic,
  summary: data.summary,
}));

export type Milestone = { date: string; title: string; summary: string };

/** Oldest first; the history section shows them newest first. */
export const history: Milestone[] = (await visible("history"))
  .sort((first, second) => first.data.date.getTime() - second.data.date.getTime())
  .map(({ data }) => ({ date: data.label, title: data.title, summary: data.summary }));

export type PresidentWord = { text: string; name: string; role: string; year: string; photo?: ImageMetadata };

const presidentEntry = (await visible("presidentWord"))[0];

export const presidentWord: PresidentWord | undefined = presidentEntry && {
  text: presidentEntry.data.text,
  name: presidentEntry.data.name,
  role: presidentEntry.data.role,
  year: presidentEntry.data.year,
  photo: presidentEntry.data.photo ? localImage(presidentEntry.data.photo, "president word") : undefined,
};

// Partners -----------------------------------------------------------------------------------------------

/** The logo's size is known for local files, so the ribbon keeps its width while logos load. */
export type Partner = { name: string; logo?: { src: string; width?: number; height?: number } };

export const partners: Partner[] = (await visible("partners")).sort(byOrder).map(({ id, data }) => {
  if (!data.logo) return { name: data.name };
  if (isRemote(data.logo)) return { name: data.name, logo: { src: data.logo } };
  const { src, width, height } = localImage(data.logo, `partner ${id}`);
  return { name: data.name, logo: { src, width, height } };
});

// Events -------------------------------------------------------------------------------------------------

// An event turns past the day after it happens; the site is rebuilt daily so this stays current.
const today = isoDay(new Date());

const eventEntries = await visible("events");

const scheduleDate = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeZone: "UTC" });
/** "samedi 11 octobre 2025 à 18 h", without the time when it is not known yet. */
const scheduleOf = (date: Date, time?: string) =>
  `${scheduleDate.format(date)}${time ? ` à ${time.replace(":00", " h").replace(":", " h ")}` : ""}`;

export type EventCard = {
  title: string;
  startsAt: string;
  past: boolean;
  summary: string;
  image?: string;
  credit?: { author: string; source: string; license: string; licenseUrl: string };
  /** For the event sheet opened from the card. */
  schedule: string;
  venue: string;
  details: string;
  participationUrl: string;
  demo: boolean;
};

/** Events with a photo, for the events lists: upcoming ones soonest first, then past ones newest first. */
export const eventCards: EventCard[] = eventEntries
  .filter(({ data }) => data.image)
  .map(({ id, data }) => {
    const startsAt = isoDay(data.date);
    return {
      title: data.title,
      startsAt,
      past: startsAt < today,
      summary: data.summary,
      image: data.image && imageUrl(data.image, `event ${id}`),
      credit: data.credit,
      schedule: scheduleOf(data.date, data.time),
      venue: data.venue ?? "Lieu à venir",
      details: data.details ?? data.summary,
      // The booking button follows the link set in the editor, demo events included; it closes once the event has happened.
      participationUrl: startsAt < today ? "" : externalLink(data.participationUrl),
      demo: data.demo,
    };
  })
  .sort((first, second) => first.past === second.past
    ? (first.past ? second.startsAt.localeCompare(first.startsAt) : first.startsAt.localeCompare(second.startsAt))
    : (first.past ? 1 : -1));

export const eventsIncludeDemo = eventEntries.some(({ data }) => data.demo);


// The major event: the board ticks « Événement majeur » on one event and only that one fills the big block,
// past or upcoming. With no tick, the block shows its empty state. If several are ticked by mistake, the one
// with the latest date wins and the build says so.
const majorEvents = eventEntries
  .filter(({ data }) => data.featured)
  .sort((first, second) => second.data.date.getTime() - first.data.date.getTime());
if (majorEvents.length > 1) {
  console.warn(`[moana] Several events are marked as major (${majorEvents.map(({ id }) => id).join(", ")}); showing ${majorEvents[0].id}.`);
}
const major = majorEvents[0];
const majorIsPast = major && isoDay(major.data.date) < today;

export const nextEvent = major && {
  title: major.data.title,
  image: major.data.image && imageUrl(major.data.image, `event ${major.id}`),
  startsAt: `${isoDay(major.data.date)}${major.data.time ? `T${major.data.time.padStart(5, "0")}:00+01:00` : ""}`,
  schedule: scheduleOf(major.data.date, major.data.time),
  venue: major.data.venue ?? "Lieu à venir",
  summary: major.data.summary,
  // Registration closes once the event has happened.
  participationUrl: majorIsPast ? "" : externalLink(major.data.participationUrl),
  past: Boolean(majorIsPast),
  demo: major.data.demo,
};

// Gallery ------------------------------------------------------------------------------------------------

const galleryEntries = await visible("gallery");

export const galleryPhotos = galleryEntries.map(({ id, data }) => ({
  image: localImage(data.image, `gallery photo ${id}`),
  alt: data.alt,
  caption: data.caption,
  date: isoDay(data.date),
}));

export const galleryHasDemo = hasUnpublished(galleryEntries);
