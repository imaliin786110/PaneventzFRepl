import { useState } from "react";
import { Link, useParams } from "wouter";
import PageLayout from "@/components/layout/PageLayout";
import SEO from "@/components/seo/SEO";
import PageHero from "@/components/site/PageHero";
import Photo from "@/components/site/Photo";
import Curtain from "@/components/site/Curtain";
import Lightbox from "@/components/site/Lightbox";
import FeaturedTechnologies from "@/components/home/FeaturedTechnologies";
import ProcessSection from "@/components/home/ProcessSection";
import { eventServices, findService, photosForService, serviceCover, photoTitle, photoCaption, type Service } from "@/lib/archive";
import { MUMBAI_CITY_PAGES, MUMBAI_LOCATION_PAGES } from "@/data/city-pages";
import { whatsappLink } from "@/lib/site";
import { WhatsAppGlyph } from "@/components/layout/FloatingWhatsApp";

function ServiceIndex() {
  return (
    <>
      <SEO
        title="Event services"
        description="Corporate events, weddings, live entertainment, award shows, launches and private experiences, produced end to end by Pan Eventz."
        canonical="/services"
      />
      <PageHero
        cue="Services"
        title="Five kinds of night. One production house."
        lede="Whatever the occasion, the same Pan Eventz team designs it, builds it and runs it on the day."
        photo={serviceCover("live-entertainment").url}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-ink pb-8 pt-4" aria-label="All services">
        <div className="wrap">
          <ul className="divide-y divide-spot/10 border-y border-spot/10">
            {eventServices.map((s, i) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group grid items-center gap-6 py-10 sm:py-14 md:grid-cols-12">
                  <div className={`overflow-hidden rounded-[18px] md:col-span-5 ${i % 2 ? "md:order-2" : ""}`}>
                    <Curtain>
                      <Photo
                        src={serviceCover(s.slug).url}
                        ratio={16 / 10}
                        sizes="(min-width:768px) 40vw, 100vw"
                        alt={s.title}
                        className="w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                      />
                    </Curtain>
                  </div>
                  <div className={`md:col-span-7 ${i % 2 ? "md:pr-10" : "md:pl-10"}`}>
                    <h2 className="t-2 text-spot transition-colors group-hover:text-tungsten">{s.title}</h2>
                    <p className="mt-3 font-display text-2xl font-bold text-tungsten/90">{s.subtitle}</p>
                    <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-haze">{s.description}</p>
                    <span className="mt-6 inline-block text-sm font-semibold text-spot underline decoration-tungsten underline-offset-4">
                      See how we produce {s.title.toLowerCase()}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-spot/10 bg-ink py-14 sm:py-20" aria-label="Mumbai event services, rentals and locations">
        <div className="wrap space-y-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-tungsten">Mumbai HQ · Turnkey Solutions</p>
            <h2 className="t-2 mt-2 text-spot">Mumbai Services &amp; Production Rentals</h2>
            <p className="mt-3 max-w-2xl text-[0.98rem] text-haze">
              Explore dedicated Mumbai pages for sound system rentals (starting ₹15,000 + transportation), stage fabrication, intelligent lighting, LED walls, and full event production.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {MUMBAI_CITY_PAGES.map((p) => (
                <Link key={p.slug} href={`/${p.slug}`} className="chip px-4 py-2 text-sm text-spot hover:text-tungsten">
                  {p.h1}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-haze">Mumbai Locations We Serve</h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {MUMBAI_LOCATION_PAGES.map((loc) => (
                <Link key={loc.slug} href={`/${loc.slug}`} className="chip px-4 py-2 text-sm text-haze hover:text-tungsten">
                  {loc.h1}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeaturedTechnologies />
      <ProcessSection />
    </>
  );
}

function ServiceDetail({ service }: { service: Service }) {
  const [open, setOpen] = useState<number | null>(null);
  const photos = photosForService(service.slug, 12);
  const items = photos.map((p) => ({ url: p.url, title: photoTitle(p), caption: photoCaption(p) }));
  const others = eventServices.filter((s) => s.slug !== service.slug);

  return (
    <>
      <SEO title={service.title} description={service.description} canonical={`/services/${service.slug}`} ogImage={serviceCover(service.slug).url} />
      <PageHero
        subtitle={service.subtitle}
        title={service.title}
        lede={service.description}
        photo={serviceCover(service.slug).url}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href={`/contact?service=${service.slug}`} className="btn-primary">
            Enquire about {service.title.toLowerCase()}
          </Link>
          <a href={whatsappLink(`Hi Pan Eventz, I'd like to discuss ${service.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="btn wa-glass">
            <WhatsAppGlyph className="h-5 w-5" /> WhatsApp us
          </a>
          {service.slug === "wedding" && (
            <>
              <Link href="/wedding-photography-videography-mumbai" className="btn-ghost">
                Mumbai Wedding Photography &amp; Video
              </Link>
              <a
                href="https://paneventz.in/wedding-photographer-mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Paneventz.in Photography Studio
              </a>
            </>
          )}
        </div>
      </PageHero>

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="scope-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="scope-title" className="t-2 mt-5 text-spot">
              The scope
            </h2>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[18px] bg-spot/10 sm:grid-cols-3 lg:col-span-8">
            {service.details.split("/").map((d) => (
              <li key={d} className="bg-ink p-7">
                <span className="block h-2 w-2 rotate-45 bg-tungsten" aria-hidden="true" />
                <p className="mt-6 font-display text-3xl font-bold leading-none text-spot">{d.trim()}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="bg-stage py-20 sm:py-28" aria-labelledby="gallery-title">
          <div className="wrap">
            <h2 id="gallery-title" className="t-2 mt-5 text-spot">
              Real productions, real rooms.
            </h2>
            <div className="mt-12 columns-2 gap-3 sm:gap-4 lg:columns-3">
              {photos.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setOpen(i)}
                  className="group mb-3 block w-full overflow-hidden rounded-[18px] sm:mb-4"
                  aria-label={`Open photo ${i + 1}: ${photoTitle(p)}`}
                >
                  <Photo
                    src={p.url}
                    sizes="(min-width:1024px) 30vw, 50vw"
                    alt={`${photoTitle(p)}: ${photoCaption(p)}`}
                    width={p.width}
                    height={p.height}
                    className="h-auto w-full transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                  />
                </button>
              ))}
            </div>
            <Link href="/media" className="btn-ghost mt-10">
              Browse the full archive
            </Link>
          </div>
          <Lightbox items={items} index={open} onChange={setOpen} />
        </section>
      )}

      <ProcessSection />

      <section className="bg-ink pb-24 sm:pb-32" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title" className="t-3 text-spot">
            Other services
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group block overflow-hidden rounded-[18px] border border-spot/10">
                  <Photo src={serviceCover(s.slug).url} ratio={16 / 10} sizes="25vw" alt="" className="w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
                  <span className="block p-5 font-display text-2xl font-bold text-spot group-hover:text-tungsten">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default function ServicePage() {
  const { serviceType } = useParams<{ serviceType?: string }>();
  const service = findService(serviceType);
  return <PageLayout>{service ? <ServiceDetail service={service} /> : <ServiceIndex />}</PageLayout>;
}
