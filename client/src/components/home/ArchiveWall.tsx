import { useMemo, useState } from "react";
import { Link } from "wouter";
import { CATEGORIES, eventPhotos, landscape, photoCaption, photoTitle } from "@/lib/archive";
import Photo from "@/components/site/Photo";
import Lightbox from "@/components/site/Lightbox";
import StageLights from "@/components/site/StageLights";

// phones: one wide frame then a 2-column sheet; tablet and up: a bento layout
const LAYOUT = [
  "sm:col-span-2 sm:row-span-2",
  "sm:col-span-1",
  "sm:col-span-1",
  "sm:col-span-1 sm:row-span-2",
  "sm:col-span-1",
  "sm:col-span-2",
  "hidden sm:block sm:col-span-1",
];

/** A filtered contact sheet of the archive on the home page; the full set lives on /media. */
export default function ArchiveWall() {
  const [category, setCategory] = useState<string>("Live production");
  const [open, setOpen] = useState<number | null>(null);

  const photos = useMemo(() => {
    const pool = eventPhotos.filter((p) => p.category === category);
    const strong = landscape(pool);
    return (strong.length >= LAYOUT.length ? strong : pool).slice(0, LAYOUT.length);
  }, [category]);

  const items = photos.map((p) => ({ url: p.url, title: photoTitle(p), caption: photoCaption(p) }));
  const total = eventPhotos.filter((p) => p.category === category).length;

  return (
    <section aria-labelledby="archive-title" className="relative isolate overflow-hidden bg-ink py-24 sm:py-32">
      <StageLights rig="wash" gels={["violet", "cyan", "magenta", "amber"]} intensity={0.8} />
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="cue">The archive</p>
            <h2 id="archive-title" className="t-1 mt-5 max-w-3xl text-spot">
              {eventPhotos.length} real frames. No stock photos.
            </h2>
          </div>
          <div role="group" aria-label="Filter archive by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:justify-end lg:px-0">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={c === category}
                className={`chip ${c === category ? "chip-on" : ""}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 columns-2 gap-3 sm:grid sm:auto-rows-[200px] sm:grid-cols-4 sm:gap-4 lg:auto-rows-[230px]">
          {photos.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setOpen(i)}
              className={`group relative mb-3 block w-full overflow-hidden rounded-[18px] bg-stage break-inside-avoid sm:mb-0 ${LAYOUT[i]}`}
              aria-label={`Open photo ${i + 1}: ${photoTitle(p)}`}
            >
              <Photo
                src={p.url}
                sizes="(min-width:1024px) 33vw, 50vw"
                alt={`${photoTitle(p)}: ${photoCaption(p)}`}
                className="h-auto w-full transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05] sm:h-full sm:object-cover"
              />
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link href={`/media?category=${encodeURIComponent(category)}`} className="btn-primary">
            Open all {total} {category.toLowerCase()} photos
          </Link>
          <Link href="/media" className="text-sm font-medium text-spot/80 underline decoration-tungsten underline-offset-4 hover:text-tungsten">
            Browse the full archive
          </Link>
        </div>
      </div>
      <Lightbox items={items} index={open} onChange={setOpen} />
    </section>
  );
}
