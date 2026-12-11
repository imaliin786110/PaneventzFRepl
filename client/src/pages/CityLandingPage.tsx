import { useState } from "react";
import { Link } from "wouter";
import { Check, MapPin } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import SEO from "@/components/seo/SEO";
import PageHero from "@/components/site/PageHero";
import Photo from "@/components/site/Photo";
import Lightbox from "@/components/site/Lightbox";
import MumbaiQuoteEstimator from "@/components/seo/MumbaiQuoteEstimator";
import { WhatsAppGlyph } from "@/components/layout/FloatingWhatsApp";
import { MUMBAI_CITY_PAGES, type CityLandingConfig } from "@/data/city-pages";
import { photosForService, serviceCover, photoTitle, photoCaption, photoForKey, landscape } from "@/lib/archive";
import { whatsappLink } from "@/lib/site";

export default function CityLandingPage({ config }: { config: CityLandingConfig }) {
  const [open, setOpen] = useState<number | null>(null);
  const servicePhotos = photosForService(config.serviceSlug, 12);
  const offset = config.slug.length % Math.max(1, servicePhotos.length - 5);
  const photos = servicePhotos.slice(offset, offset + 6);
  const items = photos.map((p) => ({ url: p.url, title: photoTitle(p), caption: photoCaption(p) }));
  const cover = (photoForKey(config.slug, landscape(servicePhotos)) ?? serviceCover(config.serviceSlug)).url;
  const others = MUMBAI_CITY_PAGES.filter((p) => p.slug !== config.slug);
  const city = config.city ?? "Mumbai";
  const canonicalPath = `/${config.slug}`;
  const fullUrl = `https://paneventz.com${canonicalPath}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: config.h1,
      description: config.metaDescription,
      url: fullUrl,
      provider: { "@id": "https://paneventz.com/#organization" },
      areaServed: { "@type": "City", name: city },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://paneventz.com/" },
        { "@type": "ListItem", position: 2, name: config.h1, item: fullUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: config.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <PageLayout>
      <SEO
        title={config.metaTitle.replace(/\s*\|\s*Pan Eventz$/i, "")}
        description={config.metaDescription}
        canonical={canonicalPath}
        ogImage={cover}
        schema={schema}
      />

      <PageHero
        cue={config.cue}
        subtitle={config.subtitle}
        title={config.h1}
        lede={config.lede}
        photo={cover}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: config.h1 }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href={`/contact?service=${config.serviceSlug}`} className="btn-primary">
            Book a {city} consultation
          </Link>
          {config.slug === "wedding-photography-videography-mumbai" && (
            <a
              href="https://paneventz.in/wedding-photographer-mumbai"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Visit Paneventz.in Wedding Studio
            </a>
          )}
          <a
            href={whatsappLink(`Hi Pan Eventz, I'm looking for ${config.h1} in ${city}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn wa-glass"
          >
            <WhatsAppGlyph className="h-5 w-5" /> WhatsApp {city} desk
          </a>
        </div>
      </PageHero>

      <section className="bg-ink py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="t-2 text-spot">{config.sectionHeading}</h2>
            <p className="rounded-[14px] border border-tungsten/25 bg-tungsten/[0.06] px-5 py-3.5 text-[0.94rem] text-spot/90">
              {config.proofNote}
            </p>
            {config.bodyParagraphs.map((para, i) => (
              <p key={i} className="text-[1.04rem] leading-relaxed text-haze">
                {para}
              </p>
            ))}
            {config.serviceSlug === "wedding" && (
              <p className="rounded-[14px] border border-spot/10 bg-spot/[0.03] px-5 py-4 text-[0.95rem] text-haze">
                Looking for luxury wedding photography &amp; 4K cinema in Mumbai? Visit our sister photography studio at{" "}
                <a
                  href="https://paneventz.in/wedding-photographer-mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-tungsten underline underline-offset-4"
                >
                  paneventz.in/wedding-photographer-mumbai
                </a>
                .
              </p>
            )}

            <div className="pt-4">
              <h3 className="font-display text-2xl font-bold text-spot">What Pan Eventz delivers</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {config.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.96rem] text-haze">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-tungsten" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="rounded-[20px] border border-spot/10 bg-spot/[0.03] p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-tungsten">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest">Key {city} Venues</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-spot">Where we produce regularly</h3>
            <ul className="mt-5 space-y-3 border-t border-spot/10 pt-5 text-[0.95rem] text-haze">
              {config.venues.map((v) => (
                <li key={v} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-tungsten" aria-hidden="true" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <MumbaiQuoteEstimator defaultSlug={config.slug} />

      {photos.length > 0 && (
        <section className="border-t border-spot/10 bg-ink py-16 sm:py-20" aria-label="Mumbai production gallery">
          <div className="wrap">
            <h2 className="t-2 text-spot">From the Pan Eventz archive</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group overflow-hidden rounded-[16px] text-left"
                >
                  <Photo
                    src={p.url}
                    ratio={16 / 10}
                    sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
                    alt={`${config.h1} — ${photoTitle(p)}`}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-spot/10 bg-ink py-16 sm:py-20" aria-label="Frequently asked questions">
        <div className="wrap max-w-4xl">
          <h2 className="t-2 text-spot">{city} Event FAQs</h2>
          <dl className="mt-8 divide-y divide-spot/10 border-y border-spot/10">
            {config.faqs.map((faq) => (
              <div key={faq.question} className="py-6">
                <dt className="font-display text-xl font-bold text-spot">{faq.question}</dt>
                <dd className="mt-2.5 text-[0.98rem] leading-relaxed text-haze">{faq.answer}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-haze">
              More Mumbai Services &amp; Production Rentals
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {others.map((o) => (
                <Link key={o.slug} href={`/${o.slug}`} className="chip inline-flex min-h-[44px] items-center px-4 py-2 text-sm text-spot hover:text-tungsten">
                  {o.h1}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Lightbox items={items} index={open} onChange={setOpen} />
    </PageLayout>
  );
}
