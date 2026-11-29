import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLocation } from "wouter";
import { GELS } from "./StageLights";

/**
 * The lights point the way: beams swing off the lighting truss and converge on
 * the WhatsApp and Call buttons in the corner dock.
 *  - finale cue: whenever the visitor reaches the last stretch of a page
 *  - idle cue: when someone pauses mid-page for a few seconds (at most once
 *    every 40 seconds, never over the hero)
 * While a cue is live, <html> carries .cue-on so the dock can answer it.
 */

type Beam = { x: number; y: number; len: number; angle: number; rgb: string; delay: number; target: "wa" | "call" };

const IDLE_MS = 5000;
const IDLE_SHOW_MS = 4500;
const IDLE_COOLDOWN_MS = 40000;

export default function LightCue() {
  const [location] = useLocation();
  const [beams, setBeams] = useState<Beam[]>([]);
  const [live, setLive] = useState(false);
  const liveRef = useRef(false);

  useEffect(() => {
    if (location.startsWith("/admin")) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let idleTimer = 0;
    let hideTimer = 0;
    let lastIdleCue = 0;
    let finale = false;
    let idle = false;

    const aim = () => {
      const wa = document.querySelector<HTMLElement>("[data-cue='whatsapp']");
      const call = document.querySelector<HTMLElement>("[data-cue='call']");
      if (!wa) return [];
      const w = window.innerWidth;
      const h = window.innerHeight;
      const small = w < 640;
      const out: Beam[] = [];
      const add = (sx: number, sy: number, el: HTMLElement | null, rgb: string, delay: number, target: Beam["target"]) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const tx = r.left + r.width / 2;
        const ty = r.top + r.height / 2;
        const dx = tx - sx;
        const dy = ty - sy;
        out.push({ x: sx, y: sy, len: Math.hypot(dx, dy), angle: (Math.atan2(dy, dx) * 180) / Math.PI - 90, rgb, delay, target });
      };
      // fixtures along the top truss and the left boom
      const truss = small ? [0.1, 0.45, 0.8] : [0.06, 0.24, 0.44, 0.64, 0.84];
      const gels = [GELS.magenta, GELS.cyan, GELS.amber, GELS.violet, GELS.white];
      truss.forEach((fx, i) => add(w * fx, -4, wa, gels[i % gels.length], i * 90, "wa"));
      add(-4, h * (small ? 0.3 : 0.38), wa, GELS.gold, truss.length * 90, "wa");
      add(w * (small ? 0.62 : 0.74), -4, call, GELS.white, 120, "call");
      add(-4, h * 0.12, call, GELS.amber, 260, "call");
      return out;
    };

    const apply = () => {
      const on = (finale || idle) && document.documentElement.style.overflow !== "hidden";
      if (on === liveRef.current) return;
      liveRef.current = on;
      if (on) setBeams(reduced ? [] : aim());
      setLive(on);
      document.documentElement.classList.toggle("cue-on", on);
    };

    const check = () => {
      const doc = document.documentElement;
      const vh = window.innerHeight;
      const remaining = doc.scrollHeight - (window.scrollY + vh);
      finale = window.scrollY > vh && remaining < vh * 1.15;
      apply();
    };

    const armIdle = () => {
      window.clearTimeout(idleTimer);
      if (idle) {
        idle = false;
        window.clearTimeout(hideTimer);
        apply();
      }
      idleTimer = window.setTimeout(() => {
        const now = Date.now();
        if (finale || window.scrollY < window.innerHeight * 1.2 || now - lastIdleCue < IDLE_COOLDOWN_MS) return;
        lastIdleCue = now;
        idle = true;
        apply();
        hideTimer = window.setTimeout(() => {
          idle = false;
          apply();
        }, IDLE_SHOW_MS);
      }, IDLE_MS);
    };

    const onScroll = () => {
      check();
      armIdle();
    };
    const onResize = () => {
      if (liveRef.current && !reduced) setBeams(aim());
    };

    const start = window.setTimeout(() => {
      check();
      armIdle();
    }, 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(idleTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      liveRef.current = false;
      setLive(false);
      document.documentElement.classList.remove("cue-on");
    };
  }, [location]);

  if (location.startsWith("/admin")) return null;

  return (
    <div aria-hidden="true" className={`light-cue ${live ? "is-live" : ""}`}>
      {beams.map((b, i) => (
        <span
          key={i}
          className={`cue-beam cue-${b.target}`}
          style={
            {
              left: `${b.x}px`,
              top: `${b.y}px`,
              height: `${b.len}px`,
              transform: `rotate(${b.angle}deg)`,
              "--rgb": b.rgb,
              "--d": `${b.delay}ms`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
