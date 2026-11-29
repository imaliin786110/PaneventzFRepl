import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import PageLayout from "@/components/layout/PageLayout";
import SEO from "@/components/seo/SEO";
import PageHero from "@/components/site/PageHero";
import Photo from "@/components/site/Photo";
import Lightbox, { type LightboxItem } from "@/components/site/Lightbox";
import { CATEGORIES, eventPhotos, featuredEventPhotos, photoCaption, photoTitle } from "@/lib/archive";

type FolderImage = { url: string; width?: number; height?: number; publicId?: string };
type Folder = { name: string; count: number; images: FolderImage[] };
type FoldersResponse = { configured: boolean; folders: Folder[] };

const PAGE = 30;
const ALL = "All moments";

/**
 * The full Pan Eventz archive. Photos come from the curated Cloudinary list;
 * when the server has Cloudinary credentials, /api/cloudinary/folders also
 * returns the archive grouped by production folder.
 */
export default function MediaPage() {
  const initial = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("category") : null;
  const [category, setCategory] = useState<string>(initial && (CATEGORIES as readonly string[]).includes(initial) ? initial : ALL);
  const [view, setView] = useState<"moments" | "productions">("moments");
  const [shown, setShown] = useState(PAGE);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);

  const { data: folderData } = useQuery<FoldersResponse>({ queryKey: ["/api/cloudinary/folders"] });
  const folders = (folderData?.folders ?? []).filter((f) => f.images.length > 0);

  const filtered = useMemo(() => (category === ALL ? eventPhotos : eventPhotos.filter((p) => p.category === category)), [category]);
  const visible = filtered.slice(0, shown);

  useEffect(() => {
    setShown(PAGE);
    const url = new URL(window.location.href);
    if (category === ALL) url.searchParams.delete("category");
    else url.searchParams.set("category", category);
    window.history.replaceState(null, "", url.toString());
  }, [category]);

  const openMoment = (i: number) => {
    setLightboxItems(filtered.map((p) => ({ url: p.url, title: photoTitle(p), caption: photoCaption(p) })));
    setSelectedPhoto(i);
  };
  const openFolder = (f: Folder, i: number) => {
    setLightboxItems(f.images.map((img) => ({ url: img.url, title: f.name, caption: "From the Pan Eventz archive" })));
    setSelectedPhoto(i);
  };

  const counts = useMemo(() => {
    const c: Record<string, number> = { [ALL]: eventPhotos.length };
    for (const p of eventPhotos) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, []);

  return (
    <PageLayout>
      <SEO
        title="Media archive"
        description={`${eventPhotos.length} photographs from Pan Eventz productions: celebrity galas, corporate events, live shows and celebrations.`}
        canonical="/media"
      />
      <PageHero
        cue="Media"
        title="The archive, unfiltered."
        lede={`${eventPhotos.length} photographs from three decades of Pan Eventz productions. Every frame is ours; none of it is stock.`}
        photo={featuredEventPhotos[3]?.url}
        crumbs={[{ label: "Home", href: "/" }, { label: "Media" }]}
      />

      <section className="bg-ink pb-24 sm:pb-32" aria-label="Photo archive">
        <div className="sticky top-[72px] z-30 border-b border-spot/10 bg-ink/85 backdrop-blur-xl">
          <div className="wrap flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
            {folders.length > 0 && (
              <div role="tablist" aria-label="Archive view" className="flex gap-1 rounded-full border border-spot/15 p-1 text-sm">
                {(["moments", "productions"] as const).map((v) => (
                  <button
                    key={v}
                    role="tab"
                    aria-selected={view === v}
                    onClick={() => setView(v)}
                    className={`rounded-full px-4 py-1.5 font-medium transition-colors ${view === v ? "bg-spot text-ink" : "text-spot/75 hover:text-spot"}`}
                  >
                    {v === "moments" ? "By moment" : "By production"}
                  </button>
                ))}
              </div>
            )}
            {view === "moments" && (
              <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
                {[ALL, ...CATEGORIES].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    aria-pressed={c === category}
                    className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      c === category ? "border-tungsten bg-tungsten text-ink" : "border-spot/20 text-spot/80 hover:border-spot/50"
                    }`}
                  >
                    {c} <span className={c === category ? "text-ink/80" : "text-haze"}>{counts[c] ?? 0}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {view === "moments" ? (
          <div className="wrap pt-10">
            <div className="columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4">
              {visible.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => openMoment(i)}
                  className="group relative mb-3 block w-full overflow-hidden rounded-[4px] bg-stage sm:mb-4"
                  aria-label={`Open photo ${i + 1} of ${filtered.length}: ${photoTitle(p)}`}
                >
                  <Photo
                    src={p.url}
                    widths={[400, 700, 1000]}
                    sizes="(min-width:1280px) 24vw, (min-width:768px) 32vw, 50vw"
                    alt={`${photoTitle(p)}: ${photoCaption(p)}`}
                    width={p.width}
                    height={p.height}
                    className="h-auto w-full transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-12 text-left text-sm font-medium text-spot opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {photoTitle(p)}
                  </span>
                </button>
              ))}
            </div>
            {shown < filtered.length && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <button onClick={() => setShown((s) => s + PAGE)} className="btn-ghost">
                  Show more photos
                </button>
                <p className="text-sm text-haze">
                  Showing {visible.length} of {filtered.length}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="wrap space-y-20 pt-14">
            {folders.map((f) => (
              <section key={f.name} aria-labelledby={`folder-${f.name}`}>
                <div className="flex items-baseline justify-between gap-6 border-b border-spot/10 pb-4">
                  <h2 id={`folder-${f.name}`} className="t-3 text-spot">
                    {f.name}
                  </h2>
                  <p className="shrink-0 text-sm text-haze">{f.count} photos</p>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                  {f.images.slice(0, 12).map((img, i) => (
                    <button
                      key={img.url}
                      onClick={() => openFolder(f, i)}
                      className="group aspect-[4/3] overflow-hidden rounded-[4px] bg-stage"
                      aria-label={`Open photo ${i + 1} from ${f.name}`}
                    >
                      <Photo src={img.url} ratio={4 / 3} widths={[400, 700]} sizes="25vw" alt={`${f.name}, photo ${i + 1}`} className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.05]" />
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </section>

      <Lightbox items={lightboxItems} index={selectedPhoto} onChange={setSelectedPhoto} />
    </PageLayout>
  );
}
