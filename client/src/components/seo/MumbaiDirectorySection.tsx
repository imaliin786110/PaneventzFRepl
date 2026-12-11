import { Link } from "wouter";
import { MUMBAI_CITY_PAGES, MUMBAI_LOCATION_PAGES } from "@/data/city-pages";

/** Shared Mumbai services, rentals, and neighborhood directory for /services and /blog. */
export default function MumbaiDirectorySection() {
  return (
    <section className="border-t border-spot/10 bg-ink py-14 sm:py-20" aria-label="Mumbai event services, rentals and locations">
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
  );
}
