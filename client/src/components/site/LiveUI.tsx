import { useEffect } from "react";

const SELECTOR = ".btn, .glass-icon, .chip";

/**
 * Makes every glass control feel alive with one set of delegated listeners:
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

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return null;
}
