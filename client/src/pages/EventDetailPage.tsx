import { useState } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PageLayout from "@/components/layout/PageLayout";
import SEO from "@/components/seo/SEO";
import PageHero from "@/components/site/PageHero";
import Photo from "@/components/site/Photo";
import Lightbox from "@/components/site/Lightbox";
import { findService, photoCaption, photoForKey, photosForService, photoTitle, eventPhotos } from "@/lib/archive";
import { bundledEvents } from "@/lib/content";

type EventRecord = {
  id: number | string;
  title: string;
  slug: string;
  description: string;
  fullDescription?: string;
  date?: string;
  location?: string;
  venue?: string;
  category?: string;
  eventType?: string;
  clientName?: string;
  attendees?: number | string;
  keyHighlights?: string[];
  images?: string[];
  bannerImage?: string;
  coverImage?: string;
};

const isOwnPhoto = (url?: string) => !!url && url.includes("res.cloudinary.com/dhxetyrkb");

/** Event dossier with Overview, Highlights and Gallery tabs; photos open in the lightbox. */
export default function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const bundledMatch = (bundledEvents as EventRecord[]).find((e) => e.slug === slug);
  const { data: event, isLoading, isError } = useQuery<EventRecord>({
    queryKey: [`/api/events/${slug}`],
    queryFn: async () => {
      try {
        const r = await fetch(`/api/events/${slug}`, { credentials: "include" });
        const type = r.headers.get("content-type") ?? "";
        if (r.ok && type.includes("application/json")) return (await r.json()) as EventRecord;
      } catch {
        // Static Hostinger build falls back to bundled case studies
      }
      if (bundledMatch) return bundledMatch;
      throw new Error("Event not found");
    },
    initialData: bundledMatch,
  });
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  if (isLoading) {
    return (
      <PageLayout>
        <div className="wrap min-h-[70vh] pt-40 text-haze">Loading event…</div>
      </PageLayout>
    );
  }

  if (isError || !event || /qa automated test/i.test(event.title)) {
    return (
      <PageLayout>
        <SEO title="Event not found" noindex />
        <div className="wrap min-h-[70vh] pt-40">
          <h1 className="t-1 text-spot">We couldn't find that event.</h1>
          <p className="mt-4 max-w-xl text-haze">The link may be out of date. The full photo archive is on the media page.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/media" className="btn-primary">
              Open the archive
            </Link>
            <Link href="/contact" className="btn-ghost">
              Contact us
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  const service = findService((event.category ?? event.eventType ?? "").toLowerCase());
  const own = [event.coverImage, event.bannerImage, ...(event.images ?? [])].filter(isOwnPhoto) as string[];
  const fallback = (service ? photosForService(service.slug, 9) : eventPhotos.slice(0, 9)).map((p) => ({ url: p.url, title: photoTitle(p), caption: photoCaption(p) }));
  const gallery = own.length ? own.map((url) => ({ url, title: event.title, caption: event.location ?? "" })) : fallback;
  const cover = own[0] ?? photoForKey(event.slug).url;
  const facts = [
    ["Date", event.date && new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })],
    ["Venue", event.venue ?? event.location],
    ["Client", event.clientName],
    ["Guests", event.attendees && Number(event.attendees).toLocaleString("en-IN")],
    ["Type", service?.title ?? event.category],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <PageLayout>
      <SEO title={event.title} description={event.description} canonical={`/event/${event.slug}`} ogImage={cover} />
      <PageHero
        cue={service?.title ?? "Production"}
        title={event.title}
        lede={event.description}
        photo={cover}
        crumbs={[{ label: "Home", href: "/" }, { label: "Media", href: "/media" }, { label: event.title }]}
      />

      <section className="bg-ink pb-24 sm:pb-32">
        <div className="wrap">
          <Tabs defaultValue="overview">
            <TabsList className="h-auto flex-wrap gap-1 rounded-full border border-spot/15 bg-transparent p-1">
              {["overview", "highlights", "gallery"].map((v) => (
                <TabsTrigger
                  key={v}
                  value={v}
                  className="rounded-full px-5 py-2 text-sm capitalize text-spot/75 data-[state=active]:bg-spot data-[state=active]:text-ink"
                >
                  {v}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="overview" className="mt-12">
              <div className="grid gap-12 lg:grid-cols-12">
                <div className="text-[1.08rem] leading-relaxed text-spot/85 lg:col-span-7">
                  <p>{event.fullDescription ?? event.description}</p>
                </div>
                {facts.length > 0 && (
                  <dl className="divide-y divide-spot/10 border-y border-spot/10 lg:col-span-5">
                    {facts.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-6 py-4">
                        <dt className="text-sm text-haze">{k}</dt>
                        <dd className="text-right text-spot">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </TabsContent>

            <TabsContent value="highlights" className="mt-12">
              {event.keyHighlights?.length ? (
                <ul className="grid gap-px overflow-hidden rounded-[18px] bg-spot/10 sm:grid-cols-2">
                  {event.keyHighlights.map((h) => (
                    <li key={h} className="bg-ink p-7 font-display text-2xl font-bold text-spot">
                      {h}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-haze">Highlights for this production will be added soon.</p>
              )}
            </TabsContent>

            <TabsContent value="gallery" className="mt-12">
              <div className="columns-2 gap-3 sm:gap-4 lg:columns-3">
                {gallery.map((g, i) => (
                  <button key={g.url + i} onClick={() => setSelectedPhoto(i)} className="mb-3 block w-full overflow-hidden rounded-[18px] sm:mb-4" aria-label={`Open photo ${i + 1}`}>
                    <Photo src={g.url} sizes="33vw" alt={g.title} className="h-auto w-full" />
                  </button>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-20 flex flex-wrap gap-3 border-t border-spot/10 pt-10">
            <Link href={`/contact${service ? `?service=${service.slug}` : ""}`} className="btn-primary">
              Plan an event like this
            </Link>
            <Link href="/media" className="btn-ghost">
              Back to the archive
            </Link>
          </div>
        </div>
      </section>
      <Lightbox items={gallery} index={selectedPhoto} onChange={setSelectedPhoto} />
    </PageLayout>
  );
}
