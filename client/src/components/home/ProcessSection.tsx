import { PROCESS } from "@/lib/site";

/** The four steps from first call to show day. Numbered because they happen in order. */
export default function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="bg-ink py-24 sm:py-32">
      <div className="wrap">
        <p className="cue">How a production runs</p>
        <h2 id="process-title" className="t-1 mt-5 max-w-3xl text-spot">
          From first call to final cue.
        </h2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[18px] bg-spot/10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="relative bg-ink p-7 sm:p-8">
              <span className="font-display text-6xl font-black leading-none text-tungsten/90">{i + 1}</span>
              <h3 className="mt-8 font-display text-3xl font-bold text-spot">{step.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-haze">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
