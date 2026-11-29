import { useState } from "react";
import { Link } from "wouter";
import { byCategory, photoCaption, photoTitle } from "@/lib/archive";
import Photo from "@/components/site/Photo";
import Curtain from "@/components/site/Curtain";
import Lightbox from "@/components/site/Lightbox";
import StageLights from "@/components/site/StageLights";

/** Celebrity Gala & red carpet moments: Imran Mirza with guests from cinema and entertainment. */
const celebrityImages = (() => {
  const all = byCategory("Celebrity moments");
  // lead with a portrait other than the founder photo used further down the home page
  const leadIdx = all.findIndex((p, i) => i > 0 && p.orientation === "portrait");
  return leadIdx > 0 ? [all[leadIdx], ...all.filter((_, i) => i !== leadIdx)] : all;
})();

export default function CelebritySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [lead, ...rest] = celebrityImages;
  const grid = rest.slice(0, 6);
  const items = celebrityImages.map((p) => ({ url: p.url, title: photoTitle(p), caption: photoCaption(p) }));

  if (!lead) return null;

  return (
    <section aria-labelledby="celeb-title" className="glow glow-left relative overflow-hidden bg-stage py-24 sm:py-32">
      <StageLights rig="moving-heads" gels={["amber", "white", "magenta", "amber"]} intensity={0.9} />
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="cue">Red carpet</p>
            <h2 id="celeb-title" className="t-1 mt-5 text-spot">
              The guest list speaks for itself.
            </h2>
          </div>
          <p className="t-lede max-w-md text-spot/70">
            Imran Mirza with icons of cinema and entertainment, on stages Pan Eventz built and ran.
          </p>
        </div>

        <div className="mt-14 grid gap-3 sm:gap-4 lg:grid-cols-12">
          <button
            onClick={() => setSelectedImage(0)}
            className="group relative overflow-hidden rounded-[18px] text-left lg:col-span-5 lg:row-span-2"
            aria-label={`Open photo: ${photoTitle(lead)}`}
          >
            <Curtain className="lg:h-full">
              <Photo
                src={lead.url}
                ratio={lead.orientation === "portrait" ? 3 / 4 : 4 / 3}
                sizes="(min-width:1024px) 40vw, 100vw"
                alt={`${photoTitle(lead)}: ${photoCaption(lead)}`}
                className="h-auto w-full transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04] lg:h-full lg:object-cover"
              />
            </Curtain>
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-20">
              <span className="block font-display text-3xl font-bold text-spot">{photoTitle(lead)}</span>
              <span className="mt-1 block text-sm text-spot/70">{photoCaption(lead)}</span>
            </span>
          </button>

          <div className="columns-2 gap-3 sm:gap-4 lg:col-span-7 lg:grid lg:grid-cols-3">
            {grid.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setSelectedImage(i + 1)}
                className="group relative mb-3 block w-full overflow-hidden rounded-[18px] break-inside-avoid sm:mb-4 lg:mb-0 lg:aspect-[4/5]"
                aria-label={`Open photo: ${photoTitle(p)}`}
              >
                <Curtain className="lg:h-full" delay={i * 70}>
                  <Photo
                    src={p.url}
                    ratio={4 / 5}
                    sizes="(min-width:1024px) 20vw, 50vw"
                    alt={`${photoTitle(p)}: ${photoCaption(p)}`}
                    className="h-auto w-full transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06] lg:h-full lg:object-cover"
                  />
                </Curtain>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <Link href="/media?category=Celebrity%20moments" className="btn-ghost">
            See every celebrity moment
          </Link>
        </div>
      </div>

      <Lightbox items={items} index={selectedImage} onChange={setSelectedImage} />
    </section>
  );
}
