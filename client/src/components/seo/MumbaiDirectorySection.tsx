import { Link } from "wouter";
import { MUMBAI_CITY_PAGES } from "@/data/city-pages";

/** Shared Mumbai services & production rentals directory for /services and /blog. */
export default function MumbaiDirectorySection() {
  return (
    <section className="border-t border-spot/10 bg-ink py-14 sm:py-20" aria-label="Mumbai event services and production rentals">
      <div className="wrap space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-tungsten">Mumbai HQ · Turnkey Solutions</p>
          <h2 className="t-2 mt-2 text-spot">Mumbai Services &amp; Production Rentals</h2>
          <p className="mt-3 max-w-2xl text-[0.98rem] text-haze">
            Serving BKC, South Mumbai, Bandra, Worli, Juhu, Andheri, Goregaon, Powai, Thane, Navi Mumbai, and Alibaug — explore our dedicated Mumbai services and AV rentals.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {MUMBAI_CITY_PAGES.map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className="chip px-4 py-2 text-sm text-spot hover:text-tungsten">
                {p.h1}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
