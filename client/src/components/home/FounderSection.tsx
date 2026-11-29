import { Link } from "wouter";
import { FOUNDER } from "@/lib/site";
import { eventPhotos, featuredEventPhotos } from "@/lib/archive";
import Photo from "@/components/site/Photo";
import Curtain from "@/components/site/Curtain";
import StageLights from "@/components/site/StageLights";

/** Founder story: Imran Mirza, with the archive photo of him among guests. */
export default function FounderSection() {
  // owner's pick for this section (archive photo 15_dsakdb, a Reliance event)
  const portrait = eventPhotos.find((p) => p.publicId === "15_dsakdb") ?? featuredEventPhotos[0];
  return (
    <section aria-labelledby="founder-title" className="glow relative overflow-hidden bg-stage py-24 sm:py-32">
      <StageLights rig="followspot" gels={["gold"]} />
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6" data-parallax="0.06">
          <Curtain className="overflow-hidden rounded-[18px]">
            <Photo src={portrait.url} sizes="(min-width:1024px) 48vw, 100vw" alt="Imran Mirza with guests at a Reliance event" className="h-auto w-full" />
          </Curtain>
          <p className="mt-3 text-sm text-haze">From the Pan Eventz archive.</p>
        </div>
        <div className="lg:col-span-6">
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
