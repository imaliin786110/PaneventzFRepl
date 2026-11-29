import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

/**
 * A follow spot operated from the lighting gallery. While the page scrolls, a
 * cone of warm light stays locked on the content title nearest the reading line
 * (section headings, card and step titles, quotes), glides when it hands over
 * to the next title, and lights the title itself. When a call-to-action row
 * (Call / WhatsApp) is on screen, the spot leaves the titles and lands on it.
 * Fixed, decorative, pointer-events: none; off over the home hero, which has
 * its own rig.
 */
const TITLES = ["main h1", "main section h2", "main section h3", "main section blockquote", "footer h2"].join(",");
const CTAS = "[data-spot-cta]";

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

    const range = document.createRange();
    let titles: Element[] = [];
    let ctas: Element[] = [];
    const collect = () => {
      titles = Array.from(document.querySelectorAll(TITLES)).filter((el) => !el.closest("[aria-label='Pan Eventz showreel']"));
      ctas = Array.from(document.querySelectorAll(CTAS));
    };
    collect();
    let collectQueued = 0;
    const mo = new MutationObserver(() => {
      if (!collectQueued) collectQueued = window.setTimeout(() => ((collectQueued = 0), collect()), 150);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    let target: Element | null = null;
    let offX = 0;
    let offY = 0;
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight * 0.4;
    let w = 320;
    let h = 140;
    let alpha = 0;
    let flare = 0;
    let raf = 0;
    let lastScroll = performance.now();

    const bounds = (el: Element) => {
      if (el.matches(CTAS)) return el.getBoundingClientRect();
      range.selectNodeContents(el); // aim at the words, not the whole block
      const r = range.getBoundingClientRect();
      return r.width ? r : el.getBoundingClientRect();
    };

    const pick = (): Element | null => {
      const vh = window.innerHeight;
      // a call to action on screen takes the spot
      for (const el of ctas) {
        const r = el.getBoundingClientRect();
        if (r.width && r.top > 70 && r.bottom < vh * 0.94) return el;
      }
      const line = vh * 0.42;
      let best: Element | null = null;
      let bestD = Infinity;
      for (const el of titles) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.bottom < 76 || r.top > vh * 0.86) continue;
        const d = Math.abs(r.top + r.height / 2 - line);
        if (d < bestD) {
          bestD = d;
          best = el;
        }
      }
      return best;
    };

    const frame = (now: number) => {
      raf = 0;
      const next = pick();
      if (next !== target) {
        target?.classList.remove("in-spot");
        if (next) {
          next.classList.add("spot-target", "in-spot");
          const r = bounds(next);
          // keep the spot where it is on screen, then let it glide onto the new title
          offX = cx - (r.left + r.width / 2);
          offY = cy - (r.top + r.height / 2);
          flare = 1;
        }
        target = next;
      }

      let tw = w;
      let th = h;
      let ta = 0;
      if (target) {
        const r = bounds(target);
        const isCta = target.matches(CTAS);
        // locked to the title: position follows it exactly while the page scrolls
        cx = r.left + r.width / 2 + offX;
        cy = r.top + r.height / 2 + offY;
        tw = Math.max(isCta ? 300 : 240, Math.min(window.innerWidth * 0.98, r.width * (isCta ? 1.25 : 1.3)));
        th = Math.max(isCta ? 150 : 110, r.height * (isCta ? 2.6 : 2.1));
        ta = 1;
      }
      offX *= 0.84;
      offY *= 0.84;
      w += (tw - w) * 0.18;
      h += (th - h) * 0.18;
      alpha += (ta - alpha) * (ta ? 0.12 : 0.2);
      flare *= 0.93;

      const glow = alpha * (0.85 + flare * 0.5);
      p.style.transform = `translate3d(${(cx - w / 2).toFixed(1)}px, ${(cy - h / 2).toFixed(1)}px, 0)`;
      p.style.width = `${w.toFixed(0)}px`;
      p.style.height = `${h.toFixed(0)}px`;
      p.style.opacity = glow.toFixed(3);
      const coneH = Math.max(0, cy - h * 0.15);
      c.style.transform = `translate3d(${(cx - w * 0.42).toFixed(1)}px, 0, 0)`;
      c.style.width = `${(w * 0.84).toFixed(0)}px`;
      c.style.height = `${coneH.toFixed(0)}px`;
      c.style.opacity = (glow * 0.9).toFixed(3);

      const settling = Math.abs(offX) + Math.abs(offY) > 0.5 || Math.abs(ta - alpha) > 0.01 || flare > 0.02;
      // keep tracking every frame while scrolling (including momentum) or settling
      if (settling || now - lastScroll < 900) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      lastScroll = performance.now();
      // update in the scroll event itself so the spot moves in the same frame as the page
      cancelAnimationFrame(raf);
      frame(lastScroll);
    };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    window.addEventListener("touchmove", kick, { passive: true });
    const settle = window.setTimeout(() => (collect(), kick()), 600);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.clearTimeout(collectQueued);
      mo.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      window.removeEventListener("touchmove", kick);
      target?.classList.remove("in-spot");
      p.style.opacity = "0";
      c.style.opacity = "0";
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
