import { Link } from "wouter";
import { MessageCircle, Phone } from "lucide-react";
import { WhatsAppGlyph } from "./FloatingWhatsApp";
import { CONTACT, NAV, whatsappLink } from "@/lib/site";
import { eventServices } from "@/lib/archive";

/** Contact roster: +91 80820 24787 (WhatsApp) and +91 98213 37523. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-spot/10 bg-ink">
      <div className="wrap pb-10 pt-20 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="t-1 text-spot">
              Your next big night
              <br />
              starts with one call.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn wa-glass">
                <WhatsAppGlyph className="h-5 w-5" /> WhatsApp us
              </a>
              <a href="tel:+918082024787" className="btn-primary is-live">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call +91 80820 24787
              </a>
              <Link href="/contact" className="btn-ghost">
                Send an enquiry
              </Link>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6">
            <div>
              <h3 className="mb-4 font-sans text-sm font-semibold text-haze">Talk to us</h3>
              <ul className="space-y-2 text-[0.95rem]">
                <li>
                  <a href="tel:+918082024787" className="text-spot hover:text-tungsten">
                    +91 80820 24787
                  </a>
                  <span className="mt-2 flex gap-2">
                    <a href="tel:+918082024787" className="chip px-3 py-1.5 text-xs">
                      <Phone className="h-3.5 w-3.5 text-tungsten" aria-hidden="true" /> Call
                    </a>
                    <a href="https://wa.me/918082024787" target="_blank" rel="noopener noreferrer" className="chip px-3 py-1.5 text-xs">
                      <WhatsAppGlyph className="h-3.5 w-3.5 text-[#3ddc74]" /> WhatsApp
                    </a>
                  </span>
                </li>
                <li>
                  <a href="tel:+919821337523" className="text-spot hover:text-tungsten">
                    +91 98213 37523
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="break-all text-spot hover:text-tungsten">
                    {CONTACT.email}
                  </a>
                </li>
              </ul>
              <address className="mt-5 text-sm not-italic leading-relaxed text-haze">
                {CONTACT.address.line1}
                <br />
                {CONTACT.address.line2}
              </address>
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

        <div className="mt-6 flex flex-col gap-2 border-t border-spot/10 pt-6 text-sm text-haze sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Pan Eventz. Founded by Imran Mirza.</p>
          <p>{CONTACT.regions}</p>
        </div>
      </div>
    </footer>
  );
}
