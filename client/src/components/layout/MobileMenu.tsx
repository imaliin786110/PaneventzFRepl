import { useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { X, Phone, Mail, MessageCircle } from "lucide-react";
import { CONTACT, NAV, whatsappLink } from "@/lib/site";
import { lockScroll } from "@/components/site/SmoothScroll";

/** Full-screen menu for phones and tablets: Home, Services, Media, About, Journal, Contact. */
export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [location] = useLocation();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const t = open ? 0 : -1;

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      className={`fixed inset-0 z-[60] flex flex-col bg-ink transition-[opacity,visibility] duration-500 lg:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-end">
        <button
          ref={closeRef}
          onClick={onClose}
          tabIndex={t}
          className="glass-icon h-11 w-11"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Mobile" className="wrap flex-1 overflow-y-auto pt-2">
        <ul>
          {NAV.map((item, i) => {
            const active = item.href === "/" ? location === "/" : location.startsWith(item.href);
            return (
              <li
                key={item.href}
                className="transition-[transform,opacity] duration-700"
                style={{
                  transitionDelay: open ? `${80 + i * 50}ms` : "0ms",
                  transform: open ? "none" : "translateY(24px)",
                  opacity: open ? 1 : 0,
                }}
              >
                <Link
                  href={item.href}
                  tabIndex={t}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`block py-1 font-display text-[3rem] font-extrabold leading-tight ${active ? "text-tungsten" : "text-spot"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="wrap space-y-3 border-t border-spot/10 py-6 text-sm">
        <a href={`tel:${CONTACT.phones[0].tel}`} tabIndex={t} className="flex items-center gap-3 text-spot">
          <Phone className="h-4 w-4 text-tungsten" aria-hidden="true" /> {CONTACT.phones[0].label}
        </a>
        <a href={`mailto:${CONTACT.email}`} tabIndex={t} className="flex items-center gap-3 text-spot">
          <Mail className="h-4 w-4 text-tungsten" aria-hidden="true" /> {CONTACT.email}
        </a>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <a href="tel:+918082024787" tabIndex={t} className="btn-primary">
            <Phone className="h-4 w-4" aria-hidden="true" /> Call
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" tabIndex={t} className="btn wa-glass">
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
          </a>
        </div>
        <Link href="/contact" tabIndex={t} onClick={onClose} className="btn-ghost w-full">
          Plan an event with us
        </Link>
      </div>
    </div>
  );
}
