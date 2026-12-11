import { useEffect, useState } from "react";

/** Defers heavy 3D/WebGL mounts until first interaction (or idle window) so mobile LCP/TBT stay fast. */
export function useIdleMount(desktopDelayMs = 1800, mobileDelayMs = 6500) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let done = false;
    const activate = () => {
      if (done) return;
      done = true;
      setMounted(true);
    };

    const events = ["pointerdown", "touchstart", "keydown", "scroll"] as const;
    events.forEach((ev) => window.addEventListener(ev, activate, { once: true, passive: true }));

    const isMobile = window.innerWidth < 768;
    const delay = isMobile ? mobileDelayMs : desktopDelayMs;
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const idleId = !isMobile && w.requestIdleCallback ? w.requestIdleCallback(activate, { timeout: delay }) : undefined;
    const timer = window.setTimeout(activate, delay);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, activate));
      if (idleId !== undefined && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      window.clearTimeout(timer);
    };
  }, [desktopDelayMs, mobileDelayMs]);

  return mounted;
}
