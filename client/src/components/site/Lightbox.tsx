import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cld } from "@/lib/archive";
import { lockScroll } from "./SmoothScroll";

export type LightboxItem = { url: string; title: string; caption?: string; category?: string };

type Props = {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number | null) => void;
};

/** Full-screen photo viewer: arrow keys, swipe, Escape to close, focus returned on close. */
export default function Lightbox({ items, index, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);
  const touch = useRef<number | null>(null);
  const open = index !== null && index >= 0 && index < items.length;

  const go = useCallback(
    (dir: number) => {
      if (index === null) return;
      onChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onChange]
  );

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    lockScroll(true);
    closeRef.current?.focus();
    return () => {
      lockScroll(false);
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        const nodes = document.querySelectorAll<HTMLElement>("[data-lightbox] button");
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onChange]);

  // preload neighbours
  useEffect(() => {
    if (!open || index === null) return;
    [1, -1].forEach((d) => {
      const n = items[(index + d + items.length) % items.length];
      if (n) new Image().src = cld(n.url, { w: 2000 });
    });
  }, [open, index, items]);

  if (!open || index === null) return null;
  const item = items[index];

  return createPortal(
    <div
      data-lightbox
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, photo ${index + 1} of ${items.length}`}
      className="fixed inset-0 z-[100] flex flex-col bg-ink/[0.97]"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="text-sm text-haze">
          <span className="text-spot">{index + 1}</span> of {items.length}
        </p>
        <button
          ref={closeRef}
          onClick={() => onChange(null)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-spot/20 text-spot hover:border-tungsten hover:text-tungsten"
          aria-label="Close photo viewer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20" onClick={(e) => e.target === e.currentTarget && onChange(null)}>
        <img
          key={item.url}
          src={cld(item.url, { w: 2000 })}
          srcSet={`${cld(item.url, { w: 1200 })} 1200w, ${cld(item.url, { w: 2000 })} 2000w, ${cld(item.url, { w: 2800 })} 2800w`}
          sizes="100vw"
          alt={item.caption ? `${item.title}: ${item.caption}` : item.title}
          className="max-h-full max-w-full object-contain"
        />
        <button
          onClick={() => go(-1)}
          className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 text-spot hover:text-tungsten sm:left-5"
          aria-label="Previous photo"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={() => go(1)}
          className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 text-spot hover:text-tungsten sm:right-5"
          aria-label="Next photo"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="px-5 py-5 sm:px-8">
        <p className="font-display text-2xl font-bold text-spot">{item.title}</p>
        {item.caption && <p className="mt-1 text-sm text-haze">{item.caption}</p>}
      </div>
    </div>,
    document.body
  );
}
