import { MessageCircle } from "lucide-react";
import { CAPABILITIES } from "@/lib/site";

const RIDER_WHATSAPP = "https://wa.me/919821337523?text=" + encodeURIComponent("Hi Pan Eventz, I need a technical rider for an event. Venue and date:");
import { landscape, byCategory } from "@/lib/archive";
import Photo from "@/components/site/Photo";
import Curtain from "@/components/site/Curtain";
import StageLights from "@/components/site/StageLights";

/**
 * Event Productions capabilities, laid out like a technical rider:
 * LED walls, stage rigging, sound, lighting, lasers, mapping, streaming and logistics.
 */
export default function FeaturedTechnologies() {
  const photo = landscape(byCategory("Live production"))[2] ?? byCategory("Live production")[0];
  return (
    <section aria-labelledby="tech-title" className="glow relative overflow-hidden bg-stage py-24 sm:py-32">
      <StageLights rig="sharpy" gels={["cyan", "violet", "white", "cyan", "magenta", "violet"]} intensity={0.75} />
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="cue">Event Productions in-house</p>
            <h2 id="tech-title" className="t-1 mt-5 text-spot">
              Everything the show runs on.
            </h2>
            <p className="t-lede mt-6 text-spot/70">
              Sound, light, screens and structures come from one production desk, so the cues line up and nobody passes the blame.
            </p>
            <div className="mt-10 hidden lg:block" data-parallax="0.05">
            <Curtain className="overflow-hidden rounded-[18px]">
              {photo && <Photo src={photo.url} ratio={4 / 3} sizes="40vw" alt="Pan Eventz live production on stage" className="w-full object-cover" />}
            </Curtain>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid grid-cols-1 border-t border-spot/10 sm:grid-cols-2">
              {CAPABILITIES.map((c) => (
                <li key={c.name} className="group border-b border-spot/10 py-6 sm:odd:pr-8 sm:even:pl-8 sm:even:border-l">
                  <h3 className="font-display text-[1.9rem] font-bold leading-none text-spot transition-colors group-hover:text-tungsten">{c.name}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-haze">{c.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-4 glass-panel rounded-[22px] p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-spot">
                Need a technical rider or a venue recce?
                <span className="block text-sm text-haze">Send us the venue and date on WhatsApp.</span>
              </p>
              <a
                href={RIDER_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="btn wa-glass shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
