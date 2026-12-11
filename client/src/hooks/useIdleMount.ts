import { useEffect, useState } from "react";

/** Defers heavy 3D/WebGL mounts until browser idle or first user interaction so mobile LCP/TBT stay fast. */
export function useIdleMount(delayMs = 1800) {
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

    const w = window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const idleId = w.requestIdleCallback ? w.requestIdleCallback(activate, { timeout: delayMs }) : undefined;
    const timer = window.setTimeout(activate, delayMs);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, activate));
      if (idleId !== undefined && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      window.clearTimeout(timer);
    };
  }, [delayMs]);

  return mounted;
}
