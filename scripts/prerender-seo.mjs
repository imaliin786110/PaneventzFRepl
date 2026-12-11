import fs from "node:fs";
import path from "node:path";

const DIST_DIR = path.resolve(import.meta.dirname, "..", "dist", "public");
const BASE_URL = "https://paneventz.com";
const DEFAULT_IMAGE =
  "https://res.cloudinary.com/dhxetyrkb/image/upload/v1749972657/11_imp_cover_page_umrvw4.jpg";

const ROUTES = [
  {
    path: "/services",
    title: "Event Services | Pan Eventz",
    description:
      "Corporate events, royal weddings, live entertainment, award shows, launches and private experiences, produced end to end by Pan Eventz.",
    type: "Service",
    h1: "Event Services by Pan Eventz",
  },
  {
    path: "/services/corporate",
    title: "Corporate Event Management & Summits | Pan Eventz",
    description:
      "Full-scale corporate summits, enterprise product launches, dealer meets, and shareholder conferences across Mumbai, Delhi NCR, Bengaluru, and India.",
    type: "Service",
    h1: "Corporate Event Management & Summits",
  },
  {
    path: "/services/wedding",
    title: "Luxury & Royal Destination Wedding Planner | Pan Eventz",
    description:
      "End-to-end royal destination wedding planning, palatial decor, hospitality, and entertainment across Udaipur, Jaipur, Goa, Mumbai, and worldwide.",
    type: "Service",
    h1: "Luxury & Royal Destination Weddings",
  },
  {
    path: "/services/live-entertainment",
    title: "Live Entertainment & Arena Concert Production | Pan Eventz",
    description:
      "Stadium-scale concerts, music festivals, intelligent stage lighting, line-array audio, and artist management by Pan Eventz.",
    type: "Service",
    h1: "Live Entertainment & Arena Production",
  },
  {
    path: "/services/awards-launches",
    title: "Award Shows & Brand Product Launches | Pan Eventz",
    description:
      "High-impact brand launches, experiential activations, and televised red-carpet award ceremonies engineered by Pan Eventz.",
    type: "Service",
    h1: "Award Shows & Brand Launches",
  },
  {
    path: "/services/private-experiences",
    title: "Private Experiences & Milestone Celebrations | Pan Eventz",
    description:
      "Bespoke milestone anniversaries, private galas, and curated luxury celebrations produced with discretion and precision.",
    type: "Service",
    h1: "Private Experiences & Milestone Celebrations",
  },
  {
    path: "/media",
    title: "Portfolio & Media Gallery | Pan Eventz",
    description:
      "Explore Pan Eventz's portfolio of luxury weddings, corporate summits, live concerts, and bespoke stage productions across India.",
    type: "CollectionPage",
    h1: "Pan Eventz Portfolio & Media Gallery",
  },
  {
    path: "/about",
    title: "About Pan Eventz & Founder Imran Mirza | Pan Eventz",
    description:
      "Led by Imran Mirza with 30+ years of production leadership, Pan Eventz delivers luxury events, corporate summits, and live shows across India and the UAE.",
    type: "AboutPage",
    h1: "About Pan Eventz & Leadership",
  },
  {
    path: "/contact",
    title: "Contact & Event Concierge | Pan Eventz",
    description:
      "Plan your corporate summit, luxury wedding, or live production with Pan Eventz in Mumbai, Delhi NCR, Udaipur, Goa, or internationally. Call +91-9821337523.",
    type: "ContactPage",
    h1: "Contact Pan Eventz Concierge",
  },
  {
    path: "/blog",
    title: "Event Production Journal & Insights | Pan Eventz",
    description:
      "Insights on luxury weddings, corporate conference planning, live event technology, and experiential marketing from Pan Eventz.",
    type: "CollectionPage",
    h1: "Pan Eventz Journal & Insights",
  },
  {
    path: "/blog/top-10-wedding-trends-2024",
    title: "Luxury Wedding Trends & Architectural Decor | Pan Eventz",
    description:
      "Key luxury wedding trends in India: architectural mandaps, sustainable hospitality, kinetic lighting, and destination guest experiences.",
    type: "Article",
    h1: "Top Luxury Wedding Trends",
  },
  {
    path: "/blog/successful-corporate-conference-planning",
    title: "Successful Corporate Conference Planning Guide | Pan Eventz",
    description:
      "How enterprise teams plan seamless corporate conferences, AV production, stage design, and executive hospitality in India.",
    type: "Article",
    h1: "Successful Corporate Conference Planning",
  },
  {
    path: "/blog/live-events-digital-marketing",
    title: "Live Events & Digital Amplification Strategy | Pan Eventz",
    description:
      "Turn live brand launches and concerts into measurable digital reach through hybrid streaming and experiential storytelling.",
    type: "Article",
    h1: "Live Events & Digital Marketing",
  },
  {
    path: "/blog/event-technology-trends-2024",
    title: "Event Technology, Kinetic Lighting & Stage Design | Pan Eventz",
    description:
      "How timecoded lighting, LED stage architecture, and spatial audio elevate corporate summits and live entertainment.",
    type: "Article",
    h1: "Event Technology & Stage Production",
  },
  {
    path: "/blog/inclusive-cultural-events",
    title: "Designing Inclusive Cultural Events & Galas | Pan Eventz",
    description:
      "Best practices for producing accessible, culturally resonant festivals and community galas at scale.",
    type: "Article",
    h1: "Inclusive Cultural Events",
  },
  {
    path: "/blog/sports-event-management-guide",
    title: "Sports Event Management & Tournament Production | Pan Eventz",
    description:
      "End-to-end tournament logistics, stadium branding, broadcast-ready lighting, and fan-zone production across India.",
    type: "Article",
    h1: "Sports Event Management Guide",
  },
  {
    "path": "/blog/mumbai-event-production-permissions-checklist",
    "title": "Mumbai Event Production, Sound & Permissions Checklist (2026 Guide) | Pan Eventz",
    "description": "A practical Mumbai checklist covering venue load-in windows at Jio World and NESCO, BMC/Fire NOCs, PPL/IPRS music licenses, and sound system planning.",
    "type": "Article",
    "h1": "Mumbai Event Production, Sound & Permissions Checklist (2026 Guide)"
  },
  {
    "path": "/blog/corporate-event-sound-led-stage-cost-mumbai",
    "title": "Corporate Event Stage, Sound & LED Wall Cost Guide in Mumbai (2026) | Pan Eventz",
    "description": "How Mumbai corporate teams budget for PA sound systems (starting ₹15,000 + transport), P2.6/P3.9 LED walls, intelligent lighting, and custom 3D stages.",
    "type": "Article",
    "h1": "Corporate Event Stage, Sound & LED Wall Cost Guide in Mumbai (2026)"
  },
  {
    path: "/event/annual-corporate-summit-2023",
    title: "Annual Corporate Summit Case Study | Pan Eventz",
    description:
      "Case study: how Pan Eventz produced a multi-track annual corporate summit with custom stage engineering and live AV.",
    type: "Article",
    h1: "Annual Corporate Summit Case Study",
  },
  {
    path: "/event/reliance-40-years-anniversary-mumbai",
    title: "Reliance 40 Years Anniversary Production Case Study | Pan Eventz",
    description:
      "Case study: landmark 40-year corporate anniversary celebration in Mumbai with arena-scale staging, intelligent lighting, and German line-array sound.",
    type: "Article",
    h1: "Reliance 40 Years Anniversary Production",
  },
  {
    path: "/event/reliance-jio-launch-mumbai",
    title: "Reliance Jio Launch Showcase Case Study | Pan Eventz",
    description:
      "Case study: flagship brand and technology launch production in Mumbai with synchronized AV reveals and CRI-95 broadcast lighting.",
    type: "Article",
    h1: "Reliance Jio Launch Showcase",
  },
  {
    path: "/event/topspin-spinnathon-mumbai",
    title: "Topspin Spinnathon Mumbai Case Study | Pan Eventz",
    description:
      "Case study: endurance sports and fitness festival production in Mumbai with outdoor PA sound, trussing, and athlete zone operations.",
    type: "Article",
    h1: "Topspin Spinnathon Mumbai",
  },
  {
    "path": "/mumbai",
    "title": "Event Management Company in Mumbai | Pan Eventz",
    "description": "Pan Eventz is a Mumbai-headquartered event management & technical production company (30+ years, 2,500+ shows) for corporate summits, luxury weddings, live concerts, and AV rentals.",
    "type": "Service",
    "h1": "Event Management Company in Mumbai"
  },
  {
    "path": "/corporate-event-management-mumbai",
    "title": "Corporate Event Management Company in Mumbai | Pan Eventz",
    "description": "Turnkey corporate event management in Mumbai for leadership summits, annual days, R&R award nights, and townhalls at Jio World BKC, NESCO, Taj, and St. Regis.",
    "type": "Service",
    "h1": "Corporate Event Management in Mumbai"
  },
  {
    "path": "/conference-dealer-meet-mumbai",
    "title": "Conference, Exhibition Stall & Dealer Meet Organizer in Mumbai | Pan Eventz",
    "description": "Expert conference, trade exhibition booth fabrication, and dealer meet organizer in Mumbai at NESCO Goregaon, Jio World BKC, and CIDCO Vashi.",
    "type": "Service",
    "h1": "Conferences, Expos & Dealer Meets in Mumbai"
  },
  {
    "path": "/luxury-wedding-planner-mumbai",
    "title": "Luxury Wedding Planner in Mumbai & Alibaug | Pan Eventz",
    "description": "Bespoke luxury wedding planner in Mumbai and Alibaug for palatial mandaps, concert-grade sangeet nights, celebrity artists, and warm guest hospitality.",
    "type": "Service",
    "h1": "Luxury Wedding Planner in Mumbai & Alibaug"
  },
  {
    "path": "/wedding-photography-videography-mumbai",
    "title": "Luxury Wedding Photography & Videography in Mumbai | Pan Eventz",
    "description": "Editorial candid wedding photography, 4K cinematic wedding films, drone coverage, and pre-wedding shoots in Mumbai — powered by our dedicated studio Paneventz.in.",
    "type": "Service",
    "h1": "Wedding Photography & Videography in Mumbai"
  },
  {
    "path": "/live-concert-production-mumbai",
    "title": "Live Concert, College Fest & Sports Event Production in Mumbai | Pan Eventz",
    "description": "Arena-scale live concert, college festival, and sports tournament production in Mumbai at MMRDA, NSCI Dome, Jio World Garden, Wankhede, and DY Patil Stadium.",
    "type": "Service",
    "h1": "Live Concerts, College Fests & Sports in Mumbai"
  },
  {
    "path": "/brand-launch-agency-mumbai",
    "title": "Brand Launch, Fashion Show & Award Show Agency in Mumbai | Pan Eventz",
    "description": "Experiential brand launches, fashion runway production, and televised red-carpet award ceremonies in Mumbai across Jio World, St. Regis, Famous Studios & Ballard Estate.",
    "type": "Service",
    "h1": "Brand Launches, Fashion & Award Shows in Mumbai"
  },
  {
    "path": "/private-party-planner-mumbai",
    "title": "Luxury Private Party & Milestone Planner in Mumbai | Pan Eventz",
    "description": "Discreet luxury private party planner in Mumbai for milestone birthdays, 25th/50th anniversaries, yacht soirees, and estate dinners in South Mumbai, Bandra, Juhu & Alibaug.",
    "type": "Service",
    "h1": "Private Party & Milestone Planner in Mumbai"
  },
  {
    "path": "/sound-system-rental-mumbai",
    "title": "Sound System Rental in Mumbai Starting ₹15,000 + Transport | Pro Mic & Mixer | Pan Eventz",
    "description": "Professional sound system on rent in Mumbai starting from ₹15,000 + transportation with wireless mics, multi-channel mixer, powered PA speakers, DJs, and on-site audio engineer.",
    "type": "Service",
    "h1": "Sound System Rental in Mumbai (₹15,000 + Transport)"
  },
  {
    "path": "/stage-setup-fabrication-mumbai",
    "title": "Stage Setup, Truss, German Hanger & Fabrication in Mumbai | Pan Eventz",
    "description": "Custom 3D stage setup, aluminum box trussing, monsoon-proof German hangers, glasshouses, fashion ramps, and wedding mandap fabrication in Mumbai.",
    "type": "Service",
    "h1": "Stage Setup, Truss & Fabrication in Mumbai"
  },
  {
    "path": "/event-lighting-rental-mumbai",
    "title": "Event, Stage, Wedding & Concert Lighting Rental in Mumbai | Pan Eventz",
    "description": "Professional event lighting rental in Mumbai: Sharpy beams, moving heads, CRI-95 runway/keynote lights, architectural uplighting, fairy canopies, and DMX operators.",
    "type": "Service",
    "h1": "Event & Stage Lighting Rental in Mumbai"
  },
  {
    "path": "/led-wall-rental-mumbai",
    "title": "LED Wall & Multi-Cam Live Streaming Rental in Mumbai | P2.6 & P3.9 | Pan Eventz",
    "description": "P2.6 indoor and P3.9 outdoor LED wall rental plus 4K multi-camera live streaming in Mumbai — Novastar processors, Watchout media servers, and ATEM live switching.",
    "type": "Service",
    "h1": "LED Wall & Live Streaming Rental in Mumbai"
  },
  {
    "path": "/event-production-company-mumbai",
    "title": "Event Production Company in Mumbai | LED, AV, Stage & Rigging | Pan Eventz",
    "description": "Turnkey technical event production house in Mumbai: stage fabrication, P2/P3 LED walls, line-array sound, intelligent lighting, show-calling, and silent DG power.",
    "type": "Service",
    "h1": "Event Production Company in Mumbai"
  }
];

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildSchema(route) {
  const url = `${BASE_URL}${route.path}`;
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
      { "@type": "ListItem", position: 2, name: route.h1, item: url },
    ],
  };

  const pageNode =
    route.type === "Service"
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: route.h1,
          description: route.description,
          url,
          provider: { "@id": `${BASE_URL}/#organization` },
          areaServed: ["Mumbai", "Delhi NCR", "Udaipur", "Goa", "Bengaluru", "India"],
        }
      : route.type === "Article"
        ? {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: route.h1,
            description: route.description,
            mainEntityOfPage: url,
            image: DEFAULT_IMAGE,
            publisher: { "@id": `${BASE_URL}/#organization` },
          }
        : {
            "@context": "https://schema.org",
            "@type": route.type,
            name: route.h1,
            description: route.description,
            url,
            isPartOf: { "@id": `${BASE_URL}/#organization` },
          };

  return JSON.stringify([pageNode, breadcrumbs]);
}

function main() {
  const templatePath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing build template at ${templatePath}`);
  }
  const template = fs.readFileSync(templatePath, "utf8");

  for (const route of ROUTES) {
    const url = `${BASE_URL}${route.path}`;
    const safeTitle = escapeHtml(route.title);
    const safeDesc = escapeHtml(route.description);

    let html = template
      .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\s*\/>/,
        `<meta name="description" content="${safeDesc}" />`,
      )
      .replace(
        /<link rel="canonical" href="[^"]*"\s*\/>/,
        `<link rel="canonical" href="${url}" />`,
      )
      .replace(
        /<meta property="og:url" content="[^"]*"\s*\/>/,
        `<meta property="og:url" content="${url}" />`,
      )
      .replace(
        /<meta property="og:title" content="[^"]*"\s*\/>/,
        `<meta property="og:title" content="${safeTitle}" />`,
      )
      .replace(
        /<meta property="og:description" content="[^"]*"\s*\/>/,
        `<meta property="og:description" content="${safeDesc}" />`,
      )
      .replace(
        /<meta name="twitter:title" content="[^"]*"\s*\/>/,
        `<meta name="twitter:title" content="${safeTitle}" />`,
      )
      .replace(
        /<meta name="twitter:description" content="[^"]*"\s*\/>/,
        `<meta name="twitter:description" content="${safeDesc}" />`,
      )
      .replace(
        "</head>",
        `    <script type="application/ld+json">${buildSchema(route)}</script>\n  </head>`,
      )
      .replace(
        `<div id="root"></div>`,
        `<div id="root"><noscript><main><h1>${escapeHtml(route.h1)}</h1><p>${safeDesc}</p><nav><a href="/">Home</a> | <a href="/services">Services</a> | <a href="/media">Media</a> | <a href="/about">About</a> | <a href="/blog">Blog</a> | <a href="/contact">Contact</a></nav></main></noscript></div>`,
      );

    const outDir = path.join(DIST_DIR, route.path.replace(/^\//, ""));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  }

  const notFoundHtml = template
    .replace(/<title>[^<]*<\/title>/, "<title>Page Not Found | Pan Eventz</title>")
    .replace("</head>", '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), notFoundHtml, "utf8");

  console.log(`Prerendered SEO metadata for ${ROUTES.length} routes + 404.html.`);
}

main();
