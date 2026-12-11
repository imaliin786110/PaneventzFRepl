import { lazy, Suspense, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowDown } from "lucide-react";
import { eventPhotos, featuredEventPhotos, photoTitle, photoCaption } from "@/lib/archive";
import Photo from "@/components/site/Photo";
import { useIdleMount } from "@/hooks/useIdleMount";
import { WhatsAppGlyph } from "@/components/layout/FloatingWhatsApp";

const WA = "https://wa.me/919821337523?text=" + encodeURIComponent("Hi Pan Eventz, I would like to discuss an event.");

// three.js loads in its own chunk so the headline paints first
const StageWall = lazy(() => import("@/components/site/StageWall"));

/**
 * Home hero. The archive is mapped onto a curved LED wall that turns slowly and
 * continuously on its own (autoRotate, no buttons); the caption follows whichever
 * production is at centre stage.
 */
export default function HeroSlider() {
  const slides = featuredEventPhotos;
  const wallPhotos = useMemo(() => {
    const ids = new Set(slides.map((s) => s.id));
    const rest = eventPhotos.filter((p) => !ids.has(p.id) && p.orientation === "landscape");
    return [...slides, ...rest];
  }, [slides]);

  const [current, setCurrent] = useState(0);
  const [ready, setReady] = useState(false);
  const showWall = useIdleMount(1800);
  const slide = wallPhotos[current] ?? wallPhotos[0];

  return (
    <section
      aria-label="Pan Eventz showreel"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Photo
          src={slides[0]?.url ?? wallPhotos[0].url}
          priority
          sizes="100vw"
          alt=""
          className="h-full w-full object-cover opacity-55"
        />
      </div>
      {showWall && (
        <Suspense fallback={null}>
          <StageWall photos={wallPhotos} onCenter={setCurrent} onReady={() => setReady(true)} className="absolute inset-0" />
        </Suspense>
      )}

      {/* stage light falloff so type always reads */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#050505_30%,rgba(5,5,5,0.72)_50%,rgba(5,5,5,0)_64%)] sm:bg-[linear-gradient(to_top,#050505_3%,rgba(5,5,5,0.62)_26%,rgba(5,5,5,0)_48%)]" />
      <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(5,5,5,0.55),rgba(5,5,5,0)_42%)] sm:block" />

      <div className="wrap relative z-10 flex h-full flex-col justify-end pb-32 sm:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className={`mb-5 hidden items-center gap-3 text-sm font-medium text-spot/80 transition-opacity duration-1000 sm:flex ${ready ? "opacity-100" : "opacity-60"}`}>
              <span className="onair h-2 w-2 rounded-full bg-gel" aria-hidden="true" />
              Live from 30 years of the Pan Eventz archive
            </p>
            <h1 className="font-display text-[clamp(2.9rem,6.4vw,6.8rem)] font-extrabold leading-[0.86] tracking-[-0.015em] text-spot drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]">
              We stage the nights <span className="text-foil">India remembers.</span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-[0.98rem] leading-relaxed text-spot/75 sm:mt-6 sm:text-[1.12rem]">
              Corporate summits, weddings, concerts and award galas, produced end to end by Imran Mirza's team, from the first sketch to the final applause.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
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

          <div className="hidden sm:block lg:col-span-4">
            <div className="border-t border-spot/15 pt-5">
              <p className="flex items-center gap-2 text-sm text-haze">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inset-0 animate-ping rounded-full bg-tungsten/60" />
                  <span className="relative h-2 w-2 rounded-full bg-tungsten" />
                </span>
                On stage now
              </p>
              <div key={slide.id} className="hero-caption">
                <p className="mt-3 font-display text-3xl font-bold text-spot">{photoTitle(slide)}</p>
                <p className="mt-1 text-sm text-haze">{photoCaption(slide)}</p>
              </div>
            </div>
          </div>
        </div>

        <a href="#archive-proof" className="mt-10 hidden items-center gap-2 self-start text-sm text-haze hover:text-tungsten sm:flex">
          <ArrowDown className="h-4 w-4" aria-hidden="true" /> Scroll for the productions
        </a>
      </div>
      <style>{`.hero-caption{animation:heroCaption 1.2s cubic-bezier(.22,1,.36,1) both}@keyframes heroCaption{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.hero-caption{animation:none}}`}</style>
    </section>
  );
}
