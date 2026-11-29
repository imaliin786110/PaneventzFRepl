import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Phone } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { CONTACT, NAV } from "@/lib/site";

export function Wordmark({ className = "", plain = false }: { className?: string; plain?: boolean }) {
  return (
    <span className={`font-display font-black leading-none tracking-[0.01em] ${className}`}>
      Pan<span className={plain ? "" : "text-tungsten"}>.</span>Eventz
    </span>
  );
}

/** Fixed header that turns into a blurred bar once the page scrolls. */
export default function Header() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  const isActive = (href: string) => (href === "/" ? location === "/" : location.startsWith(href));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded focus:bg-tungsten focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color] duration-500 ${
          scrolled ? "border-b border-spot/10 bg-ink/75 backdrop-blur-xl" : "border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent backdrop-blur-0"
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="text-[1.65rem] text-spot" aria-label="Pan Eventz home">
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.filter((n) => n.href !== "/").map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                      isActive(item.href) ? "text-tungsten" : "text-spot/80 hover:text-spot"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-tungsten" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={`tel:${CONTACT.phones[0].tel}`} className="hidden items-center gap-2 text-sm font-medium text-spot/80 hover:text-tungsten xl:flex">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {CONTACT.phones[0].label}
            </a>
            <Link href="/contact" className="btn-primary hidden min-h-[42px] px-5 text-sm sm:inline-flex">
              Plan an event
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-spot/20 text-spot hover:border-tungsten hover:text-tungsten lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
