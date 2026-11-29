import { PRODUCTIONS, STATS } from "@/lib/site";
import Counter from "@/components/site/Counter";
import StageLights from "@/components/site/StageLights";

/** Production names from the archive scroll past like a theatre marquee, then the numbers land. */
export default function ProofReel() {
  const names = [...PRODUCTIONS, ...PRODUCTIONS];
  return (
    <section id="archive-proof" aria-labelledby="proof-title" className="glow relative overflow-hidden border-y border-spot/10 bg-ink py-20 sm:py-28">
      <StageLights rig="sharpy" intensity={0.85} />
      <div className="wrap">
        <p className="cue">Productions in our archive</p>
        <h2 id="proof-title" className="t-2 mt-5 max-w-4xl text-spot">
          Thirty years of stages, launches, anniversaries and full houses.
        </h2>
      </div>

      <div className="marquee-paused relative mt-14 overflow-hidden" aria-hidden="true">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
        <div className="marquee" style={{ ["--marquee-duration" as string]: "60s" }}>
          {names.map((n, i) => (
            <span key={i} className="flex items-center whitespace-nowrap font-display text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold leading-none text-spot/90">
              {n}
              <span className="mx-8 inline-block h-3 w-3 rotate-45 bg-tungsten sm:mx-12" />
            </span>
          ))}
        </div>
      </div>
      <ul className="sr-only">
        {PRODUCTIONS.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>

      <div className="wrap mt-16 sm:mt-20">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-spot/10 pt-10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <Counter value={s.value} suffix={s.suffix} className="text-foil block font-display text-[clamp(3rem,6vw,5.25rem)] font-black leading-none" />
                <span className="mt-3 block text-base font-semibold text-spot">{s.label}</span>
                <span className="mt-1 block text-sm text-haze">{s.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
