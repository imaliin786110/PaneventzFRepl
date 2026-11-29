import { Link } from "wouter";
import { FOUNDER } from "@/lib/site";
import { featuredEventPhotos } from "@/lib/archive";
import Photo from "@/components/site/Photo";
import Curtain from "@/components/site/Curtain";

/** Founder story: Imran Mirza, with the archive photo of him among guests. */
export default function FounderSection() {
  const portrait = featuredEventPhotos[0];
  return (
    <section aria-labelledby="founder-title" className="glow overflow-hidden bg-stage py-24 sm:py-32">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Curtain className="overflow-hidden rounded-[18px]">
            <Photo src={portrait.url} ratio={4 / 5} sizes="(min-width:1024px) 40vw, 100vw" alt="Imran Mirza with guests and industry dignitaries" className="w-full object-cover" />
          </Curtain>
          <p className="mt-3 text-sm text-haze">Imran Mirza with guests and industry dignitaries.</p>
        </div>
        <div className="lg:col-span-7">
          <p className="cue">The founder</p>
          <h2 id="founder-title" className="t-1 mt-5 text-spot">
            Three decades behind the console, still on site for every show.
          </h2>
          <p className="t-lede mt-8 text-spot/80">{FOUNDER.bio}</p>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-haze">{FOUNDER.history}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-spot/10 pt-8">
            <div>
              <p className="font-display text-3xl font-bold text-spot">{FOUNDER.name}</p>
              <p className="text-sm text-haze">{FOUNDER.role}</p>
            </div>
            <Link href="/about" className="btn-ghost">
              Read the full story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
