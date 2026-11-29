import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Event lighting rigs drawn in CSS. Each section can hang its own rig:
 *  - "sharpy":       narrow, hard beams that sweep fast (Clay Paky Sharpy style)
 *  - "moving-heads": wide soft beams that pan slowly
 *  - "followspot":   a spot that tracks across the section as you scroll
 *  - "wash":         colour pools bleeding up from the stage floor
 *  - "finale":       a full fan of beams from both corners
 * The rig "powers up" with a short flicker when the section enters the viewport
 * and pauses its animation when it leaves. Purely decorative (aria-hidden).
 */

export const GELS = {
  amber: "255,181,71",
  magenta: "255,62,165",
  cyan: "62,214,255",
  violet: "139,92,255",
  white: "255,241,196",
  gold: "231,194,90",
} as const;
type Gel = keyof typeof GELS;

type Rig = "sharpy" | "moving-heads" | "followspot" | "wash" | "finale";

type Props = {
  rig: Rig;
  gels?: Gel[];
  /** where the fixtures hang */
  from?: "top" | "bottom";
  /** overall brightness, 0 to 1 */
  intensity?: number;
  className?: string;
};

const DEFAULT_GELS: Record<Rig, Gel[]> = {
  sharpy: ["magenta", "cyan", "white", "amber", "violet", "cyan"],
  "moving-heads": ["amber", "violet", "white", "magenta"],
  followspot: ["white"],
  wash: ["violet", "magenta", "amber", "cyan"],
  finale: ["gold", "magenta", "cyan", "white", "violet", "amber", "magenta", "cyan"],
};

function useStageState<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setRunning(e.isIntersecting);
        if (e.isIntersecting) setOn(true);
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, on, running };
}

export default function StageLights({ rig, gels, from = "top", intensity = 1, className = "" }: Props) {
  const { ref, on, running } = useStageState<HTMLDivElement>();
  const colours = gels ?? DEFAULT_GELS[rig];
  const spot = useRef<HTMLDivElement>(null);

  // follow spot tracks scroll progress through the section
  useEffect(() => {
    if (rig !== "followspot" || !running) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const host = ref.current;
      if (!host || !spot.current) return;
      const r = host.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      spot.current.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [rig, running, ref]);

  const state = `${on ? "is-on" : ""} ${running ? "" : "is-paused"}`;
  const style = { "--intensity": intensity } as CSSProperties;

  if (rig === "followspot") {
    return (
      <div ref={ref} aria-hidden="true" className={`stage-lights rig-followspot ${state} ${className}`} style={style}>
        <div ref={spot} className="followspot" style={{ "--rgb": GELS[colours[0]] } as CSSProperties} />
      </div>
    );
  }

  if (rig === "wash") {
    return (
      <div ref={ref} aria-hidden="true" className={`stage-lights rig-wash ${state} ${className}`} style={style}>
        {colours.map((g, i) => (
          <span
            key={i}
            className="wash-pool"
            style={
              {
                "--rgb": GELS[g],
                left: `${(i / Math.max(1, colours.length - 1)) * 100}%`,
                animationDelay: `${-i * 3.1}s`,
                "--on-delay": `${i * 140}ms`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  const isFinale = rig === "finale";
  const small = typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches;
  const list = small ? colours.slice(0, isFinale ? 4 : 4) : colours;
  const n = list.length;
  const isSharpy = rig === "sharpy" || isFinale;
  // a programmed look, as a lighting desk would run it: every fixture moves on
  // the same timeline through fan, parallel, cross and parallel positions, with a
  // small per-fixture offset so the group ripples like a chase.
  const spread = isSharpy ? 34 : 24;
  return (
    <div ref={ref} aria-hidden="true" className={`stage-lights rig-${rig} from-${from} ${state} ${className}`} style={style}>
      {from === "top" && <span className="truss" />}
      {list.map((g, i) => {
        const tpos = n > 1 ? i / (n - 1) : 0.5;
        const x = isFinale ? (i % 2 === 0 ? 3 + (i / n) * 28 : 97 - (i / n) * 28) : 7 + tpos * 86;
        const side = isFinale ? (i % 2 === 0 ? 1 : -1) : 1;
        const fan = isFinale ? side * (spread - (i / n) * 18) : spread - tpos * spread * 2;
        const cross = isFinale ? -side * (spread * 0.55) : -fan * 0.85;
        const par = isFinale ? side * 12 : 16 + (tpos - 0.5) * 6;
        const par2 = isFinale ? -side * 8 : -16 + (tpos - 0.5) * 6;
        return (
          <span
            key={i}
            className="fixture"
            style={
              {
                left: `${x}%`,
                "--rgb": GELS[g],
                "--fan": `${fan.toFixed(1)}deg`,
                "--cross": `${cross.toFixed(1)}deg`,
                "--par": `${par.toFixed(1)}deg`,
                "--par2": `${par2.toFixed(1)}deg`,
                "--offset": `${(-i * (isSharpy ? 0.18 : 0.32)).toFixed(2)}s`,
                "--on-delay": `${i * 110}ms`,
              } as CSSProperties
            }
          >
            <span className="yoke">
              <span className="beam">
                <span className="core" />
              </span>
              <span className="head" />
            </span>
            <span className="lens" />
          </span>
        );
      })}
    </div>
  );
}
