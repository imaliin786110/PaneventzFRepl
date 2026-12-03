import { Link } from "wouter";
import { MessageCircle, Phone } from "lucide-react";
import { WhatsAppGlyph } from "./FloatingWhatsApp";
import { CONTACT, NAV, whatsappLink } from "@/lib/site";
import { eventServices } from "@/lib/archive";
import StageLights from "@/components/site/StageLights";

/** Contact roster: +91 98213 37523 (default call and WhatsApp) and +91 80820 24787. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate overflow-hidden border-t border-spot/10 bg-ink">
      <StageLights rig="finale" intensity={0.7} />
      <div className="wrap pb-40 pt-20 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="t-1 text-spot">
              Your next big night
              <br />
              starts with one call.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3" data-spot-cta>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn wa-glass">
                <WhatsAppGlyph className="h-5 w-5" /> WhatsApp us
              </a>
              <a href="tel:+919821337523" className="btn-primary is-live">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call +91 98213 37523
              </a>
              <Link href="/contact" className="btn-ghost">
                Send an enquiry
              </Link>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6">
            <div>
              <h3 className="mb-4 font-sans text-sm font-semibold text-haze">Talk to us</h3>
              <ul className="space-y-4 text-[0.95rem]">
                {[
                  { label: "+91 98213 37523", tel: "+919821337523", wa: "919821337523" },
                  { label: "+91 80820 24787", tel: "+918082024787", wa: "918082024787" },
                ].map((n) => (
                  <li key={n.tel}>
                    <a href={`tel:${n.tel}`} className="text-spot hover:text-tungsten">
                      {n.label}
                    </a>
                    <span className="mt-2 flex gap-2">
                      <a href={`tel:${n.tel}`} className="chip px-3 py-1.5 text-xs" aria-label={`Call ${n.label}`}>
                        <Phone className="h-3.5 w-3.5 text-tungsten" aria-hidden="true" /> Call
                      </a>
                      <a href={`https://wa.me/${n.wa}`} target="_blank" rel="noopener noreferrer" className="chip px-3 py-1.5 text-xs" aria-label={`WhatsApp ${n.label}`}>
                        <WhatsAppGlyph className="h-3.5 w-3.5 text-[#3ddc74]" /> WhatsApp
                      </a>
                    </span>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="break-all text-spot hover:text-tungsten">
                    {CONTACT.email}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-sans text-sm font-semibold text-haze">Services</h3>
              <ul className="space-y-2 text-[0.95rem]">
                {eventServices.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-spot hover:text-tungsten">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-sans text-sm font-semibold text-haze">Explore</h3>
              <ul className="space-y-2 text-[0.95rem]">
                {NAV.filter((n) => n.href !== "/").map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-spot hover:text-tungsten">
                      {n.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={CONTACT.weddingStudio.href} className="text-spot hover:text-tungsten">
                    {CONTACT.weddingStudio.label} &middot; paneventz.in
                  </a>
                </li>
              </ul>
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {CONTACT.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-haze hover:text-tungsten">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* decorative wordmark drawn with CSS content so it isn't read or contrast-checked as text */}
        <div aria-hidden="true" data-mark="Pan.Eventz" className="footer-mark mt-20 select-none overflow-hidden" />

        <div className="mt-6 flex flex-col gap-1.5 border-t border-spot/10 pt-6 text-sm text-haze">
          <p>&copy; {year} Pan Eventz. Founded by Imran Mirza.</p>
          <p>
            Wedding photography &amp; cinematic films by Pan Eventz:{" "}
            <a href={CONTACT.weddingStudio.href} className="underline underline-offset-2 hover:text-tungsten">paneventz.in</a>
          </p>
          <p>{CONTACT.regions}</p>
        </div>
      </div>
    </footer>
  );
}
