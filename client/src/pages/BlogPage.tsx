import { useMemo, useState } from "react";
import { Link } from "wouter";
import { useApiOrBundled, bundledBlog } from "@/lib/content";
import { Search } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import SEO from "@/components/seo/SEO";
import PageHero from "@/components/site/PageHero";
import Photo from "@/components/site/Photo";
import { featuredEventPhotos } from "@/lib/archive";
import { postCover, readingTime, type BlogPost } from "@/lib/blog";
import { MUMBAI_CITY_PAGES } from "@/data/city-pages";
import { whatsappLink } from "@/lib/site";

export default function BlogPage() {
  const { data = [], isLoading, isError } = useApiOrBundled<BlogPost[]>("/api/blog", bundledBlog as BlogPost[]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const posts = useMemo(
    () => data.filter((p) => String(p.active ?? p.status ?? "true").toLowerCase() !== "false" && String(p.status ?? "").toLowerCase() !== "draft"),
    [data]
  );
  const categories = useMemo(() => ["All", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))], [posts]);
  const filtered = posts.filter((p) => {
    const q = searchTerm.trim().toLowerCase();
    const okCat = filterCategory === "All" || p.category === filterCategory;
    const okQ = !q || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q);
    return okCat && okQ;
  });
  const [lead, ...rest] = filtered;

  return (
    <PageLayout>
      <SEO title="Journal" description="Notes on planning corporate events, weddings and live productions from the Pan Eventz team." canonical="/blog" />
      <PageHero
        cue="Journal"
        title="Notes from backstage."
        lede="Planning advice and production thinking from the team that runs the show."
        photo={featuredEventPhotos[5]?.url}
        crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}
      />

      <section className="bg-ink pb-24 sm:pb-32" aria-label="Articles">
        <div className="wrap">
          <div className="flex flex-col gap-4 border-b border-spot/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by topic" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilterCategory(c)}
                  aria-pressed={c === filterCategory}
                  className={`chip ${c === filterCategory ? "chip-on" : ""}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Search articles</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-haze" aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search articles"
                className="w-full rounded-full border border-spot/15 bg-stage py-3 pl-11 pr-4 text-spot placeholder:text-haze/70 focus:border-tungsten focus:outline-none"
              />
            </label>
          </div>

          {isLoading && <p className="py-20 text-haze">Loading articles…</p>}
          {isError && <p className="py-20 text-haze">Articles couldn't load. Refresh the page to try again.</p>}
          {!isLoading && !isError && filtered.length === 0 && (
            <div className="py-20">
              <p className="font-display text-3xl font-bold text-spot">No articles match "{searchTerm}".</p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setFilterCategory("All");
                }}
                className="btn-ghost mt-6"
              >
                Clear search
              </button>
            </div>
          )}

          {lead && (
            <Link href={`/blog/${lead.slug}`} className="group mt-12 grid items-center gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-[18px] lg:col-span-7">
                <Photo src={postCover(lead).url} ratio={16 / 10} sizes="(min-width:1024px) 58vw, 100vw" alt="" className="w-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.03]" />
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm text-haze">
                  {lead.category} <span aria-hidden="true">/</span> {readingTime(lead.content)} min read
                </p>
                <h2 className="t-2 mt-4 text-spot transition-colors group-hover:text-tungsten">{lead.title}</h2>
                <p className="mt-4 leading-relaxed text-haze">{lead.excerpt}</p>
                <p className="mt-6 text-sm text-spot/80">By {lead.author}</p>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <li key={p.id}>
                  <Link href={`/blog/${p.slug}`} className="group block">
                    <div className="overflow-hidden rounded-[18px]">
                      <Photo src={postCover(p).url} ratio={16 / 10} sizes="(min-width:1024px) 30vw, 50vw" alt="" className="w-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04]" />
                    </div>
                    <p className="mt-5 text-sm text-haze">
                      {p.category} <span aria-hidden="true">/</span> {readingTime(p.content)} min read
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold leading-none text-spot transition-colors group-hover:text-tungsten">{p.title}</h3>
                    <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-haze">{p.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-24 flex flex-col gap-6 glass-panel rounded-[22px] p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="t-3 text-spot">Planning something and stuck on a detail?</h2>
              <p className="mt-2 text-haze">Ask the team directly. We answer on WhatsApp.</p>
            </div>
            <a href={whatsappLink("Hi Pan Eventz, I have a question about planning an event.")} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <section className="border-t border-spot/10 bg-ink py-14 sm:py-16" aria-label="Mumbai event services directory">
        <div className="wrap">
          <p className="text-xs font-semibold uppercase tracking-widest text-tungsten">Pan Eventz Mumbai</p>
          <h2 className="t-2 mt-2 text-spot">Explore Mumbai Services &amp; Rentals</h2>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {MUMBAI_CITY_PAGES.map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className="chip px-4 py-2 text-sm text-spot hover:text-tungsten">
                {p.h1}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
