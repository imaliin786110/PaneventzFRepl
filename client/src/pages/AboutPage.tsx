import { useApiOrBundled } from "@/lib/content";
import { Link } from "wouter";
import PageLayout from "@/components/layout/PageLayout";
import SEO from "@/components/seo/SEO";
import PageHero from "@/components/site/PageHero";
import Photo from "@/components/site/Photo";
import Curtain from "@/components/site/Curtain";
import Counter from "@/components/site/Counter";
import { FOUNDER, PRODUCTIONS, STATS, TIMELINE, VALUES, whatsappLink } from "@/lib/site";
import { byCategory, featuredEventPhotos, landscape } from "@/lib/archive";

type TeamMember = { id: string | number; name: string; position: string; bio?: string; order?: string | number };

export default function AboutPage() {
  const { data: team = [] } = useApiOrBundled<TeamMember[]>("/api/team", []); // team data holds personal contacts, so it is never bundled into the public build
  const crew = team
    .filter((m) => m.name && !/imran mirza/i.test(m.name))
    .sort((a, b) => Number(a.order ?? 99) - Number(b.order ?? 99));
  const wide = landscape(byCategory("Signature events"))[1] ?? featuredEventPhotos[1];

  return (
    <PageLayout>
      <SEO
        title="About Pan Eventz and Imran Mirza"
        description={FOUNDER.history}
        canonical="/about"
        ogImage={featuredEventPhotos[0].url}
      />
      <PageHero
        cue="About"
        title="Built by one man's thirty years in live events."
        lede={FOUNDER.history}
        photo={featuredEventPhotos[1]?.url}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="founder-title">
        <div className="wrap grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Curtain className="overflow-hidden rounded-[18px]">
              <Photo src={featuredEventPhotos[0].url} ratio={4 / 5} sizes="(min-width:1024px) 40vw, 100vw" alt="Imran Mirza with guests and industry dignitaries" className="w-full object-cover" />
            </Curtain>
          </div>
          <div className="lg:col-span-7 lg:pt-6">
            <p className="cue">Founder and Managing Director</p>
            <h2 id="founder-title" className="t-1 mt-5 text-spot">
              {FOUNDER.name}
            </h2>
            <p className="t-lede mt-8 text-spot/80">{FOUNDER.bio}</p>
            <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-spot/10 pt-10">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="text-sm text-haze">{s.label}</dt>
                  <dd>
                    <Counter value={s.value} suffix={s.suffix} className="mt-1 block font-display text-5xl font-black text-tungsten" />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-stage py-20 sm:py-28" aria-label="Mission and vision">
        <div className="wrap">
        <div className="grid gap-px overflow-hidden rounded-[18px] bg-spot/10 md:grid-cols-2">
          <div className="bg-stage p-8 sm:p-12">
            <h2 className="t-3 text-tungsten">Our mission</h2>
            <p className="mt-5 text-[1.1rem] leading-relaxed text-spot/85">{FOUNDER.mission}</p>
          </div>
          <div className="bg-stage p-8 sm:p-12">
            <h2 className="t-3 text-tungsten">Our vision</h2>
            <p className="mt-5 text-[1.1rem] leading-relaxed text-spot/85">{FOUNDER.vision}</p>
          </div>
        </div>
        </div>
      </section>

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="timeline-title">
        <div className="wrap">
          <p className="cue">The journey</p>
          <h2 id="timeline-title" className="t-1 mt-5 max-w-3xl text-spot">
            From concert sound desks to 2,500 productions.
          </h2>
          <ol className="relative mt-16 border-l border-spot/15 pl-8 sm:pl-12 lg:grid lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16 lg:border-l-0 lg:pl-0">
            {TIMELINE.map((t) => (
              <li key={t.year} className="relative pb-12 lg:border-t lg:border-spot/15 lg:pb-0 lg:pt-8">
                <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rotate-45 bg-tungsten sm:-left-[53px] lg:-top-[5px] lg:left-0" aria-hidden="true" />
                <p className="font-display text-6xl font-black leading-none text-tungsten">{t.year}</p>
                <h3 className="mt-4 font-display text-3xl font-bold text-spot">{t.title}</h3>
                <p className="mt-2 max-w-sm text-[0.98rem] leading-relaxed text-haze">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {wide && (
        <Curtain>
          <div className="relative overflow-hidden md:h-[60vh] md:min-h-[360px]">
            <Photo src={wide.url} sizes="100vw" alt="A Pan Eventz production from the archive" className="h-auto w-full md:h-full md:object-cover" />
            <div className="stage-vignette absolute inset-0" />
          </div>
        </Curtain>
      )}

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="values-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="cue">How we work</p>
            <h2 id="values-title" className="t-2 mt-5 text-spot">
              Non-negotiables.
            </h2>
          </div>
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {VALUES.map((v) => (
              <li key={v.title} className="border-t border-spot/10 pt-6">
                <h3 className="font-display text-3xl font-bold text-spot">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-haze">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {crew.length > 0 && (
        <section className="bg-stage py-20 sm:py-28" aria-labelledby="team-title">
          <div className="wrap">
            <p className="cue">The team</p>
            <h2 id="team-title" className="t-2 mt-5 text-spot">
              The people on the headsets.
            </h2>
            <ul className="mt-12 grid gap-px overflow-hidden rounded-[18px] bg-spot/10 sm:grid-cols-2 lg:grid-cols-3">
              {crew.map((m) => (
                <li key={m.id} className="bg-stage p-8">
                  <p className="font-display text-3xl font-bold text-spot">{m.name}</p>
                  <p className="mt-1 text-sm font-medium text-tungsten">{m.position}</p>
                  {m.bio && <p className="mt-4 text-[0.95rem] leading-relaxed text-haze">{m.bio}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="productions-title">
        <div className="wrap">
          <p className="cue">Productions in the archive</p>
          <h2 id="productions-title" className="t-2 mt-5 max-w-3xl text-spot">
            Names you'll recognise.
          </h2>
          <ul className="mt-10 flex flex-wrap gap-3">
            {PRODUCTIONS.map((p) => (
              <li key={p} className="rounded-full border border-spot/15 px-5 py-2.5 font-display text-xl font-bold text-spot/90">
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              Plan an event with us
            </Link>
            <a href={whatsappLink("Hi Pan Eventz, I would like to connect with your leadership team.")} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Talk to Imran Mirza's team
            </a>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
