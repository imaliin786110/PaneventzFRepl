import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

/**
 * A follow spot operated from the lighting gallery: as the page scrolls, a
 * cone of warm light glides onto whichever content title (section heading,
 * card or step title, quote) is closest to the reading line, settles on it,
 * lights the title itself and flares briefly when it lands on a new one.
 * Fixed, decorative, pointer-events: none; hidden while the home hero
 * (which has its own rig) fills the screen.
 */
// every content title: section headings, card and step titles, quotes, closing call
const TARGETS = ["main h1", "main section h2", "main section h3", "main section blockquote", "footer h2"].join(",");

export default function ContentSpot() {
  const [location] = useLocation();
  const pool = useRef<HTMLDivElement>(null);
  const cone = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (location.startsWith("/admin")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const p = pool.current;
    const c = cone.current;
    if (!p || !c) return;

    // eased state
    let x = window.innerWidth / 2;
    let y = window.innerHeight * 0.4;
    let w = 420;
    let h = 160;
    let alpha = 0;
    let flare = 0;
    let target: Element | null = null;
    let raf = 0;
    let lastMove = performance.now();
    const range = document.createRange();

    const pick = () => {
      const vh = window.innerHeight;
      const line = vh * 0.42;
      let best: Element | null = null;
      let bestD = Infinity;
      document.querySelectorAll(TARGETS).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.bottom < 70 || r.top > vh * 0.85) return;
        if (el.closest("[aria-label='Pan Eventz showreel']")) return; // the hero has its own lights
        const d = Math.abs(r.top + r.height / 2 - line);
        if (d < bestD) {
          bestD = d;
          best = el;
        }
      });
      return best as Element | null;
    };

    const frame = (now: number) => {
      raf = 0;
      const t = pick();
      if (t !== target) {
        target?.classList.remove("in-spot");
        if (t) {
          flare = 1;
          t.classList.add("spot-target", "in-spot");
        }
        target = t;
      }
      let tx = x;
      let ty = y;
      let tw = w;
      let th = h;
      let ta = 0;
      if (target) {
        // aim at the words themselves, not the whole block
        range.selectNodeContents(target);
        const r = range.getBoundingClientRect();
        const textW = r.width || target.getBoundingClientRect().width;
        tx = r.left + textW / 2;
        ty = r.top + r.height / 2;
        tw = Math.max(260, Math.min(window.innerWidth * 0.98, textW * 1.3));
        th = Math.max(120, r.height * 2.1);
        ta = 1;
      }
      const k = 0.09;
      x += (tx - x) * k;
      y += (ty - y) * k;
      w += (tw - w) * k;
      h += (th - h) * k;
      alpha += (ta - alpha) * (ta ? 0.07 : 0.16);
      flare *= 0.94;

      const glow = alpha * (0.8 + flare * 0.6);
      p.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0)`;
      p.style.width = `${w}px`;
      p.style.height = `${h}px`;
      p.style.opacity = glow.toFixed(3);
      // the cone comes down from above the viewport to the top of the pool
      const coneH = Math.max(0, y - h * 0.15);
      c.style.transform = `translate3d(${x - w * 0.42}px, 0, 0)`;
      c.style.width = `${w * 0.84}px`;
      c.style.height = `${coneH}px`;
      c.style.opacity = (glow * 0.9).toFixed(3);

      const moving = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(ta - alpha) * 100 + flare * 100 > 0.5;
      if (moving) lastMove = now;
      if (moving || now - lastMove < 300) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    const settle = window.setTimeout(kick, 600); // after route content mounts
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      p.style.opacity = "0";
      c.style.opacity = "0";
      target?.classList.remove("in-spot");
    };
  }, [location]);

  if (location.startsWith("/admin")) return null;
  return (
    <div aria-hidden="true" className="content-spot-rig">
      <div ref={cone} className="content-spot-cone" />
      <div ref={pool} className="content-spot-pool" />
    </div>
  );
}
