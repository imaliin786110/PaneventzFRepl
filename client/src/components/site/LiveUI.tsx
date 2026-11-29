import { useEffect } from "react";

const SELECTOR = ".btn, .glass-icon, .chip";

/**
 * Keeps the whole site in motion: content rises in as it scrolls into view,
 * marked photos drift with gentle parallax, and every glass control feels alive with one set of delegated listeners:
 * the specular highlight follows the pointer, buttons lean toward the cursor
 * (fine pointers only) and every press sends a ripple through the glass.
 */
export default function LiveUI() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let active: HTMLElement | null = null;

    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.setProperty("--tx", "0px");
      el.style.setProperty("--ty", "0px");
    };

    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(SELECTOR) as HTMLElement | null;
      if (el !== active) {
        reset(active);
        active = el;
      }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (fine && !reduced) {
        const strength = el.classList.contains("glass-icon") ? 0.28 : 0.16;
        el.style.setProperty("--tx", `${(x - r.width / 2) * strength}px`);
        el.style.setProperty("--ty", `${(y - r.height / 2) * strength}px`);
      }
    };

    const onLeave = () => {
      reset(active);
      active = null;
    };

    const onDown = (e: PointerEvent) => {
      if (reduced) return;
      const el = (e.target as Element | null)?.closest?.(SELECTOR) as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - r.left}px`;
      dot.style.top = `${e.clientY - r.top}px`;
      el.appendChild(dot);
      window.setTimeout(() => dot.remove(), 750);
    };

    // ---- site-wide entrance: headings, copy, cards and list items rise in as they scroll into view
    const REVEAL = [
      "main section .cue",
      "main section h2",
      "main section h3",
      "main section .t-lede",
      "main section p.measure",
      "main section dl > div",
      "main section ul > li",
      "main section ol > li:not(.process-step)",
      "main section figure",
      "main section form",
    ].join(",");
    const seen = new WeakSet<Element>();
    const io = reduced
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (e.isIntersecting) {
                e.target.classList.add("is-in");
                io?.unobserve(e.target);
              }
            }
          },
          { rootMargin: "0px 0px -8% 0px" }
        );
    const scan = () => {
      if (!io) return;
      document.querySelectorAll(REVEAL).forEach((el) => {
        if (seen.has(el) || el.closest("[data-no-reveal], [role=dialog], #mobile-menu")) return;
        seen.add(el);
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92) return; // already on screen: never hide it
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        const idx = Math.min(5, Math.max(0, siblings.indexOf(el)));
        (el as HTMLElement).style.transitionDelay = `${idx * 70}ms`;
        el.classList.add("reveal");
        io.observe(el);
      });
    };
    let scanQueued = 0;
    const mo = new MutationObserver(() => {
      if (!scanQueued) scanQueued = window.setTimeout(() => ((scanQueued = 0), scan()), 60);
    });
    scan();
    mo.observe(document.body, { childList: true, subtree: true });

    // ---- gentle parallax on marked photo blocks
    let praf = 0;
    const parallax = () => {
      praf = 0;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const k = parseFloat(el.dataset.parallax || "0.05");
        const offset = (r.top + r.height / 2 - vh / 2) * -k;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    };
    const onScrollP = () => {
      if (!praf) praf = requestAnimationFrame(parallax);
    };
    if (!reduced) {
      window.addEventListener("scroll", onScrollP, { passive: true });
      parallax();
    }

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      io?.disconnect();
      mo.disconnect();
      window.clearTimeout(scanQueued);
      window.removeEventListener("scroll", onScrollP);
      cancelAnimationFrame(praf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return null;
}
