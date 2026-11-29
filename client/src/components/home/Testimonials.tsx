import { useCallback, useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

type Testimonial = {
  id: string | number;
  name: string;
  position?: string;
  company?: string;
  rating?: number | string;
  content: string;
  eventType?: string;
};

/** Client words, managed from the admin panel. Duplicate entries are shown once. */
export default function Testimonials() {
  const { data = [] } = useQuery<Testimonial[]>({ queryKey: ["/api/testimonials"] });

  const list = useMemo(() => {
    const seen = new Set<string>();
    return data.filter((t) => {
      const key = `${t.name}|${t.content}`.toLowerCase();
      if (!t.content || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [data]);

  const [index, setIndex] = useState(0);
  const nextSlide = useCallback(() => setIndex((i) => (i + 1) % Math.max(1, list.length)), [list.length]);
  const prevSlide = useCallback(() => setIndex((i) => (i - 1 + list.length) % Math.max(1, list.length)), [list.length]);

  useEffect(() => {
    if (index >= list.length) setIndex(0);
  }, [list.length, index]);

  if (!list.length) return null;
  const t = list[index];
  const rating = Math.max(0, Math.min(5, Number(t.rating ?? 5)));

  return (
    <section aria-labelledby="words-title" className="bg-ink py-24 sm:py-32">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="cue">In their words</p>
            <h2 id="words-title" className="t-2 mt-5 text-spot">
              What clients say after the lights come up.
            </h2>
            <div className="mt-10 flex items-center gap-3">
              <button
                onClick={prevSlide}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-spot/20 text-spot hover:border-tungsten hover:text-tungsten"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextSlide}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-spot/20 text-spot hover:border-tungsten hover:text-tungsten"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <p className="ml-2 text-sm text-haze">
                <span className="text-spot">{index + 1}</span> of {list.length}
              </p>
            </div>
          </div>

          <figure key={t.id} className="lg:col-span-8" aria-live="polite">
            <div className="flex gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < rating ? "fill-tungsten text-tungsten" : "text-spot/20"}`} aria-hidden="true" />
              ))}
            </div>
            <blockquote className={`mt-6 font-display font-bold leading-[1.08] text-spot ${t.content.length > 220 ? "text-[clamp(1.6rem,2.6vw,2.5rem)]" : "text-[clamp(1.9rem,3.4vw,3.2rem)]"}`}>
              &ldquo;{t.content}&rdquo;
            </blockquote>
            <figcaption className="mt-8 border-t border-spot/10 pt-6">
              <span className="block text-lg font-semibold text-spot">{t.name}</span>
              <span className="block text-sm text-haze">{t.position && t.company && !t.position.includes(t.company) ? `${t.position}, ${t.company}` : t.position || t.company}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
