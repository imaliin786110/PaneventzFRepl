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
    path: "/event/annual-corporate-summit-2023",
    title: "Annual Corporate Summit Case Study | Pan Eventz",
    description:
      "Case study: how Pan Eventz produced a multi-track annual corporate summit with custom stage engineering and live AV.",
    type: "Article",
    h1: "Annual Corporate Summit Case Study",
  },
  {
    path: "/corporate-event-management-mumbai",
    title: "Corporate Event Management Company in Mumbai | Pan Eventz",
    description:
      "Leading corporate event management company in Mumbai for annual summits, leadership conferences, dealer meets, and enterprise galas at Jio World, NESCO, and Taj.",
    type: "Service",
    h1: "Corporate Event Management in Mumbai",
  },
  {
    path: "/luxury-wedding-planner-mumbai",
    title: "Luxury Wedding Planner in Mumbai | Pan Eventz",
    description:
      "Bespoke luxury wedding planner in Mumbai for palatial mandaps, sangeet production, celebrity entertainment, and destination weddings in Alibaug, Udaipur, and Goa.",
    type: "Service",
    h1: "Luxury Wedding Planner in Mumbai",
  },
  {
    path: "/live-concert-production-mumbai",
    title: "Live Concert & Arena Production Company in Mumbai | Pan Eventz",
    description:
      "Arena-scale live concert production in Mumbai: stage rigging, timecoded intelligent lighting, line-array audio, and festival logistics at MMRDA, NSCI Dome, and Jio World.",
    type: "Service",
    h1: "Live Concert & Arena Production in Mumbai",
  },
  {
    path: "/brand-launch-agency-mumbai",
    title: "Brand Launch & Award Show Production Agency in Mumbai | Pan Eventz",
    description:
      "Experiential brand launch and award show production agency in Mumbai. Media reveals, kinetic stages, and red-carpet ceremonies across BKC, Worli, and South Mumbai.",
    type: "Service",
    h1: "Brand Launches & Award Shows in Mumbai",
  },
  {
    path: "/mumbai",
    title: "Event Management Company in Mumbai | Pan Eventz",
    description:
      "Pan Eventz is Mumbai's premier event management & production company for corporate summits, luxury weddings, live concerts, award shows, sports events, and private galas.",
    type: "Service",
    h1: "Event Management Company in Mumbai",
  },
  {
    path: "/private-party-planner-mumbai",
    title: "Luxury Private Party & Milestone Planner in Mumbai | Pan Eventz",
    description:
      "Discreet luxury private party planner in Mumbai for milestone birthdays, 25th/50th anniversaries, yacht soirees, and private estate dinners in South Mumbai, Bandra, and Alibaug.",
    type: "Service",
    h1: "Private Party & Milestone Planner in Mumbai",
  },
  {
    path: "/award-show-production-mumbai",
    title: "Award Show Production Company in Mumbai | Pan Eventz",
    description:
      "End-to-end award show production company in Mumbai: red-carpet staging, broadcast lighting, LED scenic design, celebrity hospitality, and show-calling.",
    type: "Service",
    h1: "Award Show Production Company in Mumbai",
  },
  {
    path: "/sports-event-management-mumbai",
    title: "Sports Event Management & Tournament Production in Mumbai | Pan Eventz",
    description:
      "Turnkey sports event management in Mumbai for corporate cricket leagues, marathons, stadium ceremonies, and fan-zone activations at Wankhede, Brabourne, and DY Patil.",
    type: "Service",
    h1: "Sports Event Management in Mumbai",
  },
  {
    path: "/conference-dealer-meet-mumbai",
    title: "Conference, Exhibition & Dealer Meet Organizer in Mumbai | Pan Eventz",
    description:
      "Expert conference, trade exhibition, and dealer meet organizer in Mumbai. Custom booths, keynote stages, breakout rooms, and delegate logistics at NESCO and Jio World.",
    type: "Service",
    h1: "Conferences & Dealer Meets in Mumbai",
  },
  {
    path: "/sound-system-rental-mumbai",
    title: "Sound System Rental in Mumbai Starting ₹15,000 + Transport | Pro Mic & Mixer | Pan Eventz",
    description:
      "Professional sound system on rent in Mumbai starting from ₹15,000 + transportation, with wireless mics, digital mixer, powered PA speakers, and on-site audio engineer across Mumbai.",
    type: "Service",
    h1: "Sound System Rental in Mumbai (₹15,000 + Transport)",
  },
  {
    path: "/stage-setup-fabrication-mumbai",
    title: "Stage Setup, Truss & Custom Fabrication in Mumbai | Pan Eventz",
    description:
      "Custom 3D stage setup, aluminum box trussing, fashion ramps, corporate backdrops, and luxury wedding mandap fabrication in Mumbai across BKC, Goregaon, Bandra, and South Mumbai.",
    type: "Service",
    h1: "Stage Setup & Custom Fabrication in Mumbai",
  },
  {
    path: "/event-lighting-rental-mumbai",
    title: "Event, Stage & Concert Lighting Rental in Mumbai | Pan Eventz",
    description:
      "Professional event lighting rental in Mumbai: Sharpy beams, moving heads, wash/profile lights, architectural uplighting, DMX/timecoded concert rigs, and wedding lighting.",
    type: "Service",
    h1: "Event & Stage Lighting Rental in Mumbai",
  },
  {
    path: "/event-production-company-mumbai",
    title: "Event Production Company in Mumbai | LED, AV, Stage & Rigging | Pan Eventz",
    description:
      "Turnkey technical event production house in Mumbai: P2/P3 LED walls, line-array sound, intelligent lighting, stage fabrication, show-calling, and live streaming.",
    type: "Service",
    h1: "Event Production Company in Mumbai",
  },
  {
    path: "/led-wall-rental-mumbai",
    title: "LED Wall & Video Screen Rental in Mumbai | P2.6 & P3.9 | Pan Eventz",
    description:
      "High-brightness P2.6 indoor and P3.9 outdoor LED wall rental in Mumbai with Novastar processors, curved LED setups, Watchout media servers, and on-site video technicians.",
    type: "Service",
    h1: "LED Wall & AV Screen Rental in Mumbai",
  },
  {
    path: "/cultural-festival-event-organizer-mumbai",
    title: "Cultural Event, College Fest & Community Gala Organizer in Mumbai | Pan Eventz",
    description:
      "Experienced cultural festival, college fest, Rotary/community gala, and heritage concert organizer in Mumbai — stage, sound, lighting, artist booking & crowd management.",
    type: "Service",
    h1: "Cultural Events & College Fests in Mumbai",
  },
  {
    path: "/wedding-photography-videography-mumbai",
    title: "Luxury Wedding Photography & Videography in Mumbai | Pan Eventz",
    description:
      "Editorial candid wedding photography, 4K cinematic wedding films, drone coverage, and pre-wedding shoots in Mumbai across Taj Mahal Palace, Taj Lands End, St. Regis & Alibaug — powered by Paneventz.in.",
    type: "Service",
    h1: "Wedding Photography & Videography in Mumbai",
  },
  {
    path: "/dj-sound-lighting-package-mumbai",
    title: "DJ, Sound System & Party Lighting Package in Mumbai | Pan Eventz",
    description:
      "Complete DJ, sound system, and party lighting packages in Mumbai for sangeets, cocktail nights, corporate after-parties, and private celebrations across South Mumbai, Bandra, Juhu & Powai.",
    type: "Service",
    h1: "DJ, Sound & Lighting Packages in Mumbai",
  },
  {
    path: "/truss-rigging-pandal-setup-mumbai",
    title: "German Hanger, Waterproof Pandal & Truss Setup in Mumbai | Pan Eventz",
    description:
      "Heavy-duty aluminum box trussing, monsoon-proof German hangers, clear-span glasshouse tents, and outdoor pandal structures on rent in Mumbai for weddings, expos & concerts.",
    type: "Service",
    h1: "German Hanger, Pandal & Truss Setup in Mumbai",
  },
  {
    path: "/live-streaming-broadcast-mumbai",
    title: "Multi-Cam Live Streaming & Event Broadcast Production in Mumbai | Pan Eventz",
    description:
      "Professional multi-camera 4K live streaming, Zoom/Teams/YouTube webinar production, and hybrid corporate townhall broadcast services in Mumbai.",
    type: "Service",
    h1: "Multi-Cam Live Streaming & Broadcast in Mumbai",
  },
  {
    path: "/fashion-show-production-mumbai",
    title: "Fashion Show & Runway Production Company in Mumbai | Pan Eventz",
    description:
      "Turnkey fashion show production in Mumbai: glossy runway ramps, CRI-95 photography lighting, backstage quick-change bays, front-row seating & sound design.",
    type: "Service",
    h1: "Fashion Show & Runway Production in Mumbai",
  },
  {
    path: "/annual-day-corporate-gala-mumbai",
    title: "Corporate Annual Day, Townhall & Employee Gala Organizer in Mumbai | Pan Eventz",
    description:
      "End-to-end corporate annual day, R&R award night, townhall, and employee gala planner in Mumbai — stage, AV, team engagement, emcees, and live entertainment.",
    type: "Service",
    h1: "Corporate Annual Days & Employee Galas in Mumbai",
  },
  {
    path: "/exhibition-stall-design-mumbai",
    title: "Exhibition Stall Design & Trade Show Booth Fabricator in Mumbai | Pan Eventz",
    description:
      "Custom 3D exhibition stall design, modular trade show booth fabrication, LED kiosks, and pavilion setup at NESCO Goregaon, Jio World BKC, and CIDCO Vashi, Mumbai.",
    type: "Service",
    h1: "Exhibition Stall Design & Fabrication in Mumbai",
  },
  {
    path: "/event-planner-thane-central-mumbai",
    title: "Event & Wedding Planner in Thane, Mulund & Ghatkopar | Pan Eventz",
    description:
      "Full-service event management, corporate gala, and luxury wedding planner in Thane, Mulund, Powai & Ghatkopar — lawns, convention halls, sound, stage & decor.",
    type: "Service",
    h1: "Event & Wedding Planner in Thane & Central Suburbs",
  },
  {
    path: "/event-planner-chembur-dadar-matunga-mumbai",
    title: "Event & Wedding Planner in Dadar, Matunga & Chembur Mumbai | Pan Eventz",
    description:
      "Trusted event management, cultural gala, and wedding planner in Dadar, Matunga, Sion & Chembur, Mumbai — Shanmukhananda, Acres Club, Chembur Gymkhana & Shivaji Park.",
    type: "Service",
    h1: "Event & Wedding Planner in Dadar, Matunga & Chembur",
  },
  {
    path: "/event-management-bkc-mumbai",
    title: "Event Management Company in BKC Mumbai | Pan Eventz",
    description:
      "Turnkey event management & production in BKC (Bandra Kurla Complex), Mumbai — Jio World Convention Centre, Jio World Garden, MMRDA Grounds, Trident & Sofitel BKC.",
    type: "Service",
    h1: "Event Management in BKC, Mumbai",
  },
  {
    path: "/event-planner-south-mumbai",
    title: "Luxury Event & Wedding Planner in South Mumbai | Pan Eventz",
    description:
      "Premier luxury event & wedding planner in South Mumbai (Colaba, Nariman Point, Cuffe Parade, Ballard Estate) — Taj Mahal Palace, Oberoi, Trident, and NCPA.",
    type: "Service",
    h1: "Event & Wedding Planner in South Mumbai",
  },
  {
    path: "/event-planner-bandra-worli-mumbai",
    title: "Event & Wedding Production in Bandra, Worli & Lower Parel | Pan Eventz",
    description:
      "Full-service event production in Bandra, Worli & Lower Parel — Taj Lands End, Four Seasons Worli, The St. Regis Mumbai, NSCI Dome, and Mahalaxmi Racecourse.",
    type: "Service",
    h1: "Event Production in Bandra, Worli & Lower Parel",
  },
  {
    path: "/event-planner-juhu-andheri-mumbai",
    title: "Event Planner in Juhu & Andheri Mumbai | Pan Eventz",
    description:
      "Top event & wedding planner in Juhu and Andheri, Mumbai — JW Marriott Juhu, Novotel, Sahara Star, The Lalit Sahar, and studio film-city productions.",
    type: "Service",
    h1: "Event & Wedding Planner in Juhu & Andheri",
  },
  {
    path: "/event-management-goregaon-powai-mumbai",
    title: "Exhibition, Conference & Event Management in Goregaon & Powai | Pan Eventz",
    description:
      "Corporate event, trade exhibition, and conference organizer in Goregaon & Powai, Mumbai — NESCO Bombay Exhibition Centre, The Westin Powai Lake, and Film City.",
    type: "Service",
    h1: "Exhibitions & Events in Goregaon & Powai",
  },
  {
    path: "/event-planner-alibaug-navi-mumbai",
    title: "Alibaug Villa Wedding & Navi Mumbai Event Planner | Pan Eventz",
    description:
      "Luxury private villa wedding planner in Alibaug and large-scale corporate/stadium event management in Navi Mumbai (DY Patil Stadium, CIDCO Vashi, Radisson Blu Alibaug).",
    type: "Service",
    h1: "Alibaug Weddings & Navi Mumbai Events",
  },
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
