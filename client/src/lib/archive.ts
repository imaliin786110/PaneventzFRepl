import { eventPhotos, featuredEventPhotos, eventServices, type EventPhoto } from "./event-content";

export type { EventPhoto };
export { eventPhotos, featuredEventPhotos, eventServices };

export type Service = (typeof eventServices)[number];

const GRADE = "e_improve:indoor:60/e_vibrance:25/e_sharpen:60";

/** Insert Cloudinary delivery transforms (with the house colour grade) into an upload URL. */
export function cld(url: string, opts: { w?: number; h?: number; crop?: "limit" | "fill" | "pad"; q?: "good" | "best" | "eco" } = {}) {
  if (!url || !url.includes("res.cloudinary.com")) return url;
  const marker = "/image/upload/";
  const i = url.indexOf(marker);
  if (i === -1) return url;
  const head = url.slice(0, i + marker.length);
  let rest = url.slice(i + marker.length);
  // strip any transforms that are already present
  rest = rest.replace(/^(?:[a-z]{1,2}_[^/]+\/)+/, "");
  const t = ["f_auto", `q_auto:${opts.q ?? "good"}`];
  if (opts.w) t.push(`w_${Math.round(opts.w)}`);
  if (opts.h) t.push(`h_${Math.round(opts.h)}`);
  if (opts.w || opts.h) t.push(`c_${opts.crop ?? "limit"}`);
  if (opts.crop === "fill") t.push("g_auto");
  if (opts.crop === "pad") t.push("b_rgb:050505");
  // house grade, applied at delivery so the originals stay untouched:
  // auto exposure/white balance for indoor event light, a little colour, crisper detail
  return `${head}${GRADE}/${t.join(",")}/${rest}`;
}

export function srcSet(url: string, widths = [480, 800, 1200, 1800], crop?: { ratio: number }) {
  if (!url.includes("res.cloudinary.com")) return undefined;
  return widths
    .map((w) => `${crop ? cld(url, { w, h: Math.round(w / crop.ratio), crop: "fill" }) : cld(url, { w })} ${w}w`)
    .join(", ");
}

const GENERIC = /^(pan eventz archive|event moment|guest experience|image\d|uvs\d|img|dsc)/i;

/** Archive titles like "Event moment DSC 1317" are file names, so show the category instead. */
export function photoTitle(p: EventPhoto) {
  return GENERIC.test(p.title.trim()) ? p.category : p.title;
}

export function photoCaption(p: EventPhoto) {
  return p.description.startsWith("A real Pan Eventz moment") ? "From the Pan Eventz archive" : p.description;
}

export const CATEGORIES = ["Celebrity moments", "Signature events", "Live production", "Corporate productions", "Community events"] as const;

export function byCategory(category: string) {
  return eventPhotos.filter((p) => p.category === category);
}

export function landscape(list: EventPhoto[] = eventPhotos) {
  return list.filter((p) => p.orientation === "landscape" && p.width >= 1500);
}

/** Which archive categories illustrate each service. */
export const SERVICE_CATEGORY: Record<string, string[]> = {
  corporate: ["Corporate productions", "Live production"],
  wedding: ["Signature events", "Community events"],
  "live-entertainment": ["Live production", "Celebrity moments"],
  "awards-launches": ["Celebrity moments", "Signature events"],
  "private-experiences": ["Community events", "Signature events"],
};

/** Old service URLs from earlier versions of the site still resolve to the closest service. */
const SERVICE_ALIASES: Record<string, string> = {
  "corporate-events": "corporate",
  weddings: "wedding",
  "wedding-planning": "wedding",
  sports: "live-entertainment",
  "sports-events": "live-entertainment",
  concerts: "live-entertainment",
  cultural: "awards-launches",
  "cultural-events": "awards-launches",
  educational: "private-experiences",
  "educational-events": "private-experiences",
  private: "private-experiences",
};

export function findService(slug?: string) {
  if (!slug) return undefined;
  const key = SERVICE_ALIASES[slug] ?? slug;
  return eventServices.find((s) => s.slug === key);
}

export function photosForService(slug: string, limit = 12) {
  const cats = SERVICE_CATEGORY[slug] ?? [];
  const seen = new Set<string>();
  const out: EventPhoto[] = [];
  for (const c of cats) {
    for (const p of byCategory(c)) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        out.push(p);
      }
    }
  }
  return out.slice(0, limit);
}

/** A stable cover photo per service, chosen from strong landscape frames. */
export function serviceCover(slug: string) {
  const list = landscape(photosForService(slug, 40));
  return list[0] ?? photosForService(slug, 1)[0] ?? eventPhotos[0];
}

/** Deterministic pick so editorial cards always get the same real photo. */
export function photoForKey(key: string, pool: EventPhoto[] = landscape()) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return pool[h % pool.length];
}
