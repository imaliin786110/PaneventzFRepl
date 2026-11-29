import { useEffect, useRef, useState } from "react";
import { PROCESS } from "@/lib/site";
import StageLights from "@/components/site/StageLights";

/**
 * The four steps from first call to show day, played like a cue sequence:
 * a tungsten line runs through the steps as the section scrolls, and each
 * step lights up when the line reaches it. Numbered because they happen in order.
 */
export default function ProcessSection() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the section top reaches 85% of the viewport, 1 when its bottom passes 70%
      const start = vh * 0.85;
      const end = vh * 0.7;
      const total = r.height + (start - end);
      const p = (start - r.top) / total;
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const n = PROCESS.length;
  const line = Math.min(1, progress * 1.15);

  return (
    <section ref={ref} aria-labelledby="process-title" className="glow glow-left relative overflow-hidden bg-ink py-24 sm:py-32">
      <StageLights rig="moving-heads" from="bottom" gels={["amber", "violet", "amber"]} intensity={0.55} />
      <div className="wrap">
        <p className="cue">How a production runs</p>
        <h2 id="process-title" className="t-1 mt-5 max-w-3xl text-spot">
          From first call to final cue.
        </h2>

        <ol className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* cue line: horizontal on large screens, vertical on phones */}
          <span aria-hidden="true" className="absolute left-0 right-0 top-0 hidden h-px bg-spot/10 lg:block">
            <span className="block h-px origin-left bg-gradient-to-r from-tungsten-soft via-tungsten to-tungsten-deep shadow-[0_0_12px_rgba(212,175,55,0.8)]" style={{ transform: `scaleX(${line})` }} />
          </span>
          <span aria-hidden="true" className="absolute bottom-0 left-[27px] top-0 w-px bg-spot/10 sm:hidden">
            <span className="block w-px origin-top bg-gradient-to-b from-tungsten-soft via-tungsten to-tungsten-deep shadow-[0_0_12px_rgba(212,175,55,0.8)]" style={{ height: "100%", transform: `scaleY(${line})` }} />
          </span>

          {PROCESS.map((step, i) => {
            const on = line >= (i + 0.35) / n;
            return (
              <li
                key={step.title}
                className={`process-step relative pl-16 sm:pl-0 lg:pt-10 ${on ? "is-on" : ""}`}
                style={{ transitionDelay: on ? `${i * 60}ms` : "0ms" }}
              >
                <span
                  aria-hidden="true"
                  className={`process-dot absolute left-[20px] top-2 h-4 w-4 rounded-full sm:hidden lg:-top-2 lg:left-0 lg:block`}
                />
                <div className="process-card glass-panel rounded-[22px] p-7 sm:p-8">
                  <span className={`process-num font-display text-7xl font-black leading-none ${on ? "text-foil" : ""}`}>{i + 1}</span>
                  <h3 className="mt-6 font-display text-3xl font-bold text-spot">{step.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-haze">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
