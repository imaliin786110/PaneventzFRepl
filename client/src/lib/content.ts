import { useQuery } from "@tanstack/react-query";
import testimonialsJson from "../../../data/testimonials.json";
import blogJson from "../../../data/blogPosts.json";
import eventsJson from "../../../data/events.json";

/**
 * paneventz.com is deployed as static files (GitHub Actions to Hostinger), so
 * there is no /api there. Each hook asks the API first (local dev or a Node host)
 * and falls back to the same data/ JSON bundled at build time.
 */
async function apiOr<T>(url: string, fallback: T): Promise<T> {
  try {
    const r = await fetch(url, { credentials: "include" });
    const type = r.headers.get("content-type") ?? "";
    if (!r.ok || !type.includes("application/json")) return fallback;
    const data = await r.json();
    return Array.isArray(data) && data.length ? (data as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useApiOrBundled<T>(url: string, bundled: T) {
  return useQuery<T>({ queryKey: [url, "bundled"], queryFn: () => apiOr(url, bundled), initialData: bundled });
}

export const bundledTestimonials = testimonialsJson as unknown[];
export const bundledBlog = blogJson as unknown[];
export const bundledEvents = eventsJson as unknown[];

/** True when the API answers with JSON (local server). False on the static live site. */
export async function apiAvailable() {
  try {
    const r = await fetch("/api/testimonials", { method: "GET" });
    return r.ok && (r.headers.get("content-type") ?? "").includes("application/json");
  } catch {
    return false;
  }
}
