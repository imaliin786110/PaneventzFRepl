import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * Points the visitor to the WhatsApp and Call dock. No beams: on-page, the
 * follow spot lands on the call-to-action row; here the dock answers by glowing
 * and showing its label (<html>.cue-on), at the end of a page and when someone
 * pauses mid-page (at most once every 40 s, never over the hero).
 */
const IDLE_MS = 5000;
const IDLE_SHOW_MS = 4500;
const IDLE_COOLDOWN_MS = 40000;

export default function LightCue() {
  const [location] = useLocation();

  useEffect(() => {
    if (location.startsWith("/admin")) return;
    const root = document.documentElement;
    let idleTimer = 0;
    let hideTimer = 0;
    let lastIdleCue = 0;
    let finale = false;
    let idle = false;

    const apply = () => root.classList.toggle("cue-on", (finale || idle) && root.style.overflow !== "hidden");

    const check = () => {
      const vh = window.innerHeight;
      finale = window.scrollY > vh && root.scrollHeight - (window.scrollY + vh) < vh * 1.15;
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
        hideTimer = window.setTimeout(() => ((idle = false), apply()), IDLE_SHOW_MS);
      }, IDLE_MS);
    };

    const onScroll = () => {
      check();
      armIdle();
    };
    const start = window.setTimeout(onScroll, 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(idleTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("scroll", onScroll);
      root.classList.remove("cue-on");
    };
  }, [location]);

  return null;
}
