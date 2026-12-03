/**
 * Single source of truth for Pan Eventz contact points and brand content
 * used across the public site. Contact details are unchanged from the
 * previous site; production names come from the owner's own Cloudinary
 * archive folders.
 */

export const CONTACT = {
  phones: [
    { label: "+91 98213 37523", tel: "+919821337523" },
    { label: "+91 80820 24787", tel: "+918082024787" },
  ],
  /** default line for both WhatsApp and calls */
  whatsappNumber: "919821337523",
  whatsappLabel: "+91 98213 37523",
  /** second line (Ali Mirza), also on WhatsApp */
  second: { label: "+91 80820 24787", tel: "+918082024787", whatsapp: "918082024787" },
  email: "info@paneventz.com",
  regions: "Mumbai, Delhi NCR and across India",
  /** sister site: Pan Eventz wedding photography & films */
  weddingStudio: { label: "Wedding Photography & Films", href: "https://paneventz.in" },
  socials: [
    { label: "Instagram", href: "https://instagram.com/paneventz" },
    { label: "Facebook", href: "https://facebook.com/paneventz" },
    { label: "LinkedIn", href: "https://linkedin.com/company/paneventz" },
    { label: "X (Twitter)", href: "https://twitter.com/paneventz" },
  ],
} as const;

export function whatsappLink(message = "Hi Pan Eventz, I would like to discuss an event.") {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Media", href: "/media" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

/** Productions named in the Pan Eventz Cloudinary archive (folder names from the owner's brief). */
export const PRODUCTIONS = [
  "Reliance 40 Years Anniversary",
  "Reliance Jio Launch",
  "Reliance corporate event",
  "Jio event",
  "College event with Aamir Khan",
  "Topspin Spinnathon",
  "LEAP",
  "Richa Housing",
  "Rotary",
  "Imran Mirza with celebrities",
] as const;

export const STATS = [
  { value: 30, suffix: "+", label: "Years in live events", note: "Imran Mirza's first concert productions, 1994" },
  { value: 2500, suffix: "+", label: "Productions delivered", note: "Galas, launches, weddings, concerts and leagues" },
  { value: 100, suffix: "+", label: "Cities", note: "Across India and abroad" },
  { value: 98, suffix: "%", label: "Repeat enterprise clients", note: "Clients who come back for the next one" },
] as const;

export const FOUNDER = {
  name: "Imran Mirza",
  role: "Founder & Managing Director",
  bio: "With over 30 years of landmark experience in event production, Imran Mirza has directed iconic events across India and the UAE. His mastery over concert acoustics, stadium logistics, VIP artist security and royal destination weddings is the foundation Pan Eventz is built on.",
  history:
    "Founded in 2017 by industry veteran Imran Mirza with over 30 years of premier entertainment and event industry experience, Pan Eventz has orchestrated over 2,500 landmark corporate galas, celebrity concerts, royal destination weddings and large-scale sports leagues across 100+ cities in India and abroad.",
  mission:
    "To engineer transcendent live experiences that captivate audiences, elevate brands and create everlasting memories through spatial design, concert acoustics and zero-compromise execution.",
  vision:
    "To set the benchmark for luxury event production and stadium-scale live entertainment across India, the Middle East and worldwide.",
} as const;

export const TIMELINE = [
  { year: "1994", title: "The genesis", text: "Imran Mirza starts orchestrating large-scale concert acoustics and touring artist hospitality across India." },
  { year: "2005", title: "Stadium productions", text: "Computerised line-array sound engineering and multi-tier stage rigging for national stadium shows." },
  { year: "2017", title: "Pan Eventz is founded", text: "Formal establishment of Pan Eventz as a full-spectrum event management and AV production house." },
  { year: "2020", title: "Hybrid and virtual", text: "Low-latency 4K live broadcast infrastructure for multinational corporate summits." },
  { year: "2024", title: "2,500 productions", text: "2,500+ productions across 100+ cities, with 98% of enterprise clients returning." },
  { year: "2026", title: "Turnkey expansion", text: "Destination weddings and international corporate pavilions across the UAE and Europe." },
] as const;

export const VALUES = [
  { title: "Flawless execution", text: "Zero tolerance for error, audio-visual cues on the second and white-glove hospitality." },
  { title: "Creative innovation", text: "Architectural stage structures, laser and projection mapping, and bespoke sensory experiences." },
  { title: "Integrity", text: "Transparent budgeting, verified technical riders and complete confidentiality for VIPs." },
  { title: "Founder oversight", text: "Direct leadership oversight from the first concept meeting to the final applause." },
] as const;

/** Production capabilities from the owner's original website brief. */
export const CAPABILITIES = [
  { name: "LED walls", text: "Modular LED screens and stage-wide video walls, mapped to the show content." },
  { name: "Stage design and rigging", text: "Custom stages, truss structures and set builds engineered for the venue." },
  { name: "Sound systems", text: "Line-array concert sound tuned for arenas, ballrooms and open grounds." },
  { name: "Lighting and lasers", text: "Moving heads, laser shows and atmospheric effects programmed to cue." },
  { name: "Projection mapping", text: "Building and stage surfaces turned into moving canvases." },
  { name: "Fireworks and effects", text: "Pyro, cold sparks and finale moments, handled with licensed crews." },
  { name: "Audio and video shooting", text: "Multi-camera coverage, photography and highlight films." },
  { name: "Live streaming", text: "Broadcast-grade streams for hybrid audiences and remote stakeholders." },
  { name: "Content creation", text: "Show openers, stage visuals and social content made for the event." },
  { name: "Logistics", text: "Transport, procurement, permissions and on-ground coordination." },
] as const;

export const PROCESS = [
  { title: "Brief", text: "We listen: audience, scale, budget, date, and what the night has to achieve." },
  { title: "Concept", text: "A creative direction, stage plan and run of show you can see before you commit." },
  { title: "Production", text: "Vendors, technical riders, rehearsals and artist logistics, managed by one team." },
  { title: "Show day", text: "Imran Mirza's crew runs every cue on site, from doors to the final applause." },
] as const;
