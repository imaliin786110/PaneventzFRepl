import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, ArrowDown } from "lucide-react";
import { eventPhotos, featuredEventPhotos, photoTitle, photoCaption } from "@/lib/archive";
import { WhatsAppGlyph } from "@/components/layout/FloatingWhatsApp";

const SLIDE_MS = 6500;
const WA = "https://wa.me/918082024787?text=" + encodeURIComponent("Hi Pan Eventz, I would like to discuss an event.");

// three.js loads in its own chunk so the headline paints first
const StageWall = lazy(() => import("@/components/site/StageWall"));

/**
 * Home hero. The archive is mapped onto a curved LED wall; prevSlide / nextSlide
 * turn the wall to the next featured production and update the caption.
 */
export default function HeroSlider() {
  const slides = featuredEventPhotos;
  const wallPhotos = useMemo(() => {
    const ids = new Set(slides.map((s) => s.id));
    const rest = eventPhotos.filter((p) => !ids.has(p.id) && p.orientation === "landscape");
    return [...slides, ...rest];
  }, [slides]);

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  const nextSlide = useCallback(() => setCurrent((c) => (c + 1) % slides.length), [slides.length]);
  const prevSlide = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(nextSlide, SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [current, paused, nextSlide]);

  const slide = slides[current];

  return (
    <section
      aria-label="Pan Eventz showreel"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Suspense fallback={null}>
        <StageWall photos={wallPhotos} focus={current} onReady={() => setReady(true)} className="absolute inset-0" />
      </Suspense>

      {/* stage light falloff so type always reads */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#050505_18%,rgba(5,5,5,0.78)_52%,rgba(5,5,5,0.1)_78%)] sm:bg-[linear-gradient(to_top,#050505_6%,rgba(5,5,5,0.55)_38%,rgba(5,5,5,0)_62%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(5,5,5,0.75),rgba(5,5,5,0)_55%)]" />

      <div className="wrap relative z-10 flex h-full flex-col justify-end pb-32 sm:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 xl:col-span-9">
            <p className={`mb-6 flex items-center gap-3 text-sm font-medium text-spot/80 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-60"}`}>
              <span className="onair h-2 w-2 rounded-full bg-gel" aria-hidden="true" />
              Live from 30 years of the Pan Eventz archive
            </p>
            <h1 className="t-hero text-spot">
              We stage the nights <span className="text-foil">India remembers.</span>
            </h1>
            <p className="t-lede measure mt-7 text-spot/75">
              Corporate summits, weddings, concerts and award galas, produced end to end by Imran Mirza's team, from the first sketch to the final applause.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary is-live">
                Plan your event
              </Link>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn wa-glass">
                <WhatsAppGlyph className="h-5 w-5" /> WhatsApp
              </a>
              <Link href="/media" className="btn-ghost hidden sm:inline-flex">
                See the work
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 xl:col-span-3">
            <div className="border-t border-spot/15 pt-5" aria-live="polite">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-haze">
                  On stage now <span className="text-spot">{String(current + 1).padStart(2, "0")}</span> / {String(slides.length).padStart(2, "0")}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={prevSlide}
                    className="glass-icon h-11 w-11"
                    aria-label="Previous featured production"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="glass-icon h-11 w-11"
                    aria-label="Next featured production"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <p key={slide.id} className="mt-4 font-display text-3xl font-bold text-spot">
                {photoTitle(slide)}
              </p>
              <p className="mt-1 text-sm text-haze">{photoCaption(slide)}</p>
              <div className="mt-5 h-px w-full bg-spot/10">
                <div
                  key={`${current}-${paused}`}
                  className="h-px bg-tungsten"
                  style={{ animation: paused ? "none" : `heroProgress ${SLIDE_MS}ms linear forwards`, width: paused ? "0%" : undefined }}
                />
              </div>
            </div>
          </div>
        </div>

        <a href="#archive-proof" className="mt-10 hidden items-center gap-2 self-start text-sm text-haze hover:text-tungsten sm:flex">
          <ArrowDown className="h-4 w-4" aria-hidden="true" /> Scroll for the productions
        </a>
      </div>
      <style>{`@keyframes heroProgress{from{width:0%}to{width:100%}}`}</style>
    </section>
  );
}
