import { useEffect, useState } from "react";
import { useLocation } from "wouter";

const WHATSAPP_URL = "https://wa.me/918082024787?text=" + encodeURIComponent("Hi Pan Eventz, I would like to discuss an upcoming event.");

/** Floating WhatsApp button (+91 80820 24787), hidden on admin screens. */
export default function FloatingWhatsApp() {
  const [location] = useLocation();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (location.startsWith("/admin")) return null;

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Pan Eventz on WhatsApp, +91 80820 24787"
      className={`fixed bottom-5 right-5 z-40 flex h-14 items-center gap-3 rounded-full bg-[#1FAF52] px-4 text-white shadow-[0_10px_30px_-8px_rgba(31,175,82,0.6)] transition-all duration-500 sm:bottom-7 sm:right-7 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M16.04 3C9.4 3 4 8.36 4 14.96c0 2.3.66 4.46 1.8 6.3L4 29l7.98-1.76a12.1 12.1 0 0 0 4.06.7C22.68 27.94 28 22.58 28 15.98 28 9.38 22.68 3 16.04 3Zm0 21.9c-1.3 0-2.58-.24-3.78-.7l-.46-.18-4.74 1.04 1.08-4.56-.3-.48a9.8 9.8 0 0 1-1.6-5.4c0-5.42 4.46-9.82 9.8-9.82 5.36 0 9.72 4.4 9.72 9.820 0 5.42-4.36 10.28-9.72 10.28Zm5.36-7.36c-.3-.14-1.74-.86-2-.96-.28-.1-.48-.14-.68.14-.2.3-.78.96-.96 1.16-.18.2-.36.22-.66.08-.3-.14-1.24-.46-2.36-1.46-.88-.78-1.46-1.74-1.64-2.04-.18-.3-.02-.46.12-.6.14-.14.3-.36.46-.54.14-.18.2-.3.3-.5.1-.2.04-.38-.02-.52-.08-.14-.68-1.62-.92-2.22-.24-.58-.5-.5-.68-.5h-.58c-.2 0-.52.08-.8.38-.26.3-1.040 1.02-1.04 2.48s1.06 2.88 1.22 3.08c.14.2 2.1 3.2 5.08 4.48.7.3 1.26.48 1.68.62.7.22 1.36.2 1.86.12.56-.08 1.74-.7 1.98-1.4.24-.68.24-1.28.18-1.4-.08-.12-.28-.2-.58-.34Z" />
      </svg>
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
