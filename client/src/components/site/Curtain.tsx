import type { ReactNode } from "react";
import { useInView } from "./useInView";

/**
 * The site's single reveal: a stage-black curtain lifts off the frame.
 * The curtain is an overlay, so the photo underneath is never clipped and
 * native lazy loading still sees it.
 */
export default function Curtain({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`relative ${className}`}>
      {children}
      <span
        aria-hidden="true"
        className={`curtain-cover pointer-events-none absolute inset-0 bg-ink ${inView ? "is-in" : ""}`}
        style={{ transitionDelay: `${delay}ms` }}
      />
    </div>
  );
}
