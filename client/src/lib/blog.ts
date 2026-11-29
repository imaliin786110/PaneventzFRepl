import { photoForKey, landscape, eventPhotos } from "./archive";

export type BlogPost = {
  id: string | number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  authorTitle?: string;
  publishDate?: string;
  category: string;
  image?: string;
  tags?: string | string[];
  active?: string | boolean;
  status?: string;
};

/** Journal covers use real archive photographs rather than stock images. */
export function postCover(p: BlogPost) {
  if (p.image && p.image.includes("res.cloudinary.com")) {
    return { url: p.image };
  }
  return photoForKey(p.slug, landscape(eventPhotos));
}

export function readingTime(text = "") {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export function formatDate(d?: string) {
  if (!d) return "";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return d;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
