import { useRef, useState, type PointerEvent } from "react";
import { Link } from "wouter";
import { eventServices, serviceCover } from "@/lib/archive";
import Photo from "@/components/site/Photo";
import StageLights from "@/components/site/StageLights";

/**
 * Services as a stage with five cues. activeCategory selects the service;
 * the photo panel tilts toward the pointer like a lit flat on a revolve.
 */
export default function PremiumServices() {
  const [activeCategory, setActiveCategory] = useState(eventServices[0].slug);
  const active = eventServices.find((s) => s.slug === activeCategory) ?? eventServices[0];
  const card = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !card.current) return;
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.transform = `perspective(1400px) rotateY(${x * 7}deg) rotateX(${-y * 6}deg)`;
  };
  const onLeave = () => {
    if (card.current) card.current.style.transform = "perspective(1400px) rotateY(0deg) rotateX(0deg)";
  };

  return (
    <section aria-labelledby="services-title" className="relative isolate overflow-hidden bg-ink py-24 sm:py-32">
      <StageLights rig="followspot" gels={["white"]} />
      <div className="wrap">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="cue">What we produce</p>
            <h2 id="services-title" className="t-1 mt-5 text-spot">
              One team for the whole show.
            </h2>
            <p className="t-lede mt-6 text-spot/70">
              Pick the kind of night you are planning. Every service is designed, built and run by the same Pan Eventz crew.
            </p>

            <div role="tablist" aria-label="Services" className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0">
              {eventServices.map((s) => {
                const on = s.slug === activeCategory;
                return (
                  <button
                    key={s.slug}
                    role="tab"
                    id={`tab-${s.slug}`}
                    aria-selected={on}
                    aria-controls="service-panel"
                    onClick={() => setActiveCategory(s.slug)}
                    className={`group flex shrink-0 items-center justify-between gap-6 whitespace-nowrap rounded-full border px-4 py-3 lg:rounded-none text-left transition-colors lg:w-full lg:border-0 lg:border-b lg:border-spot/10 lg:px-0 lg:py-5 ${
                      on ? "border-tungsten text-tungsten" : "border-spot/15 text-spot/70 hover:text-spot"
                    }`}
                  >
                    <span className="font-display text-xl font-bold lg:text-[2rem] lg:leading-none">{s.title}</span>
                    <span
                      className={`hidden h-px bg-tungsten transition-all duration-500 lg:block ${on ? "w-14" : "w-0 group-hover:w-6"}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div id="service-panel" role="tabpanel" aria-labelledby={`tab-${active.slug}`}>
              <div
                ref={card}
                onPointerMove={onMove}
                onPointerLeave={onLeave}
                className="relative overflow-hidden rounded-[22px] bg-stage md:aspect-[4/3] transition-transform duration-500 ease-out will-change-transform"
              >
                {eventServices.map((s) => {
                  const on = s.slug === activeCategory;
                  return (
                    <div
                      key={s.slug}
                      className={`transition-opacity duration-700 md:absolute md:inset-0 md:block ${on ? "relative opacity-100" : "hidden opacity-0"}`}
                    >
                      <Photo src={serviceCover(s.slug).url} ratio={4 / 3} sizes="(min-width:1024px) 55vw, 100vw" alt={s.title} className="h-auto w-full md:h-full md:object-cover" />
                    </div>
                  );
                })}
                <div className="stage-vignette pointer-events-none absolute inset-0" />
                <p className="absolute bottom-4 left-5 right-5 font-display text-[clamp(1.7rem,4vw,3.4rem)] font-extrabold leading-none text-spot drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">{active.subtitle}</p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-5">
                <p className="text-[1.05rem] leading-relaxed text-spot/80 sm:col-span-3">{active.description}</p>
                <div className="sm:col-span-2">
                  <ul className="space-y-1.5 text-sm text-haze">
                    {active.details.split("/").map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <span className="h-1 w-1 rotate-45 bg-tungsten" aria-hidden="true" />
                        {d.trim()}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/contact?service=${active.slug}`} className="btn-primary">
                  Enquire about {active.title.toLowerCase()}
                </Link>
                <Link href={`/services/${active.slug}`} className="btn-ghost">
                  How we do it
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
