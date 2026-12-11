export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityLandingConfig {
  slug: string;
  serviceSlug: "corporate" | "wedding" | "live-entertainment" | "awards-launches";
  cue: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  lede: string;
  bodyParagraphs: string[];
  venues: string[];
  deliverables: string[];
  faqs: CityFaq[];
}

export const MUMBAI_CITY_PAGES: CityLandingConfig[] = [
  {
    slug: "corporate-event-management-mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · Corporate",
    metaTitle: "Corporate Event Management Company in Mumbai | Pan Eventz",
    metaDescription:
      "Leading corporate event management company in Mumbai for annual summits, leadership conferences, dealer meets, and enterprise galas at Jio World, NESCO, and Taj.",
    h1: "Corporate Event Management in Mumbai",
    subtitle: "Summits · Conferences · Dealer Meets",
    lede: "Turnkey stage engineering, broadcast-grade AV, and executive hospitality across BKC, Lower Parel, Worli, and South Mumbai.",
    bodyParagraphs: [
      "Pan Eventz produces high-stakes corporate summits, leadership offsites, shareholder meetings, and enterprise galas across Mumbai. Led by Imran Mirza with 30+ years of production leadership, our in-house technical and creative teams handle everything from 3D stage architecture to show-calling.",
      "Whether you are hosting 3,000 delegates at Jio World Convention Centre in BKC or an intimate CXO roundtable at The Taj Mahal Palace, every cue, LED wall, and guest touchpoint is rehearsed to precision."
    ],
    venues: [
      "Jio World Convention Centre, BKC",
      "NESCO Bombay Exhibition Centre, Goregaon",
      "The Taj Mahal Palace, Colaba",
      "The St. Regis Mumbai, Lower Parel",
      "Taj Lands End, Bandra",
      "Four Seasons Hotel, Worli"
    ],
    deliverables: [
      "3D stage design & custom fabrication",
      "Wide-format LED walls & timecoded AV",
      "Executive registration, badges & hospitality",
      "Keynote speaker & artist management",
      "Multi-camera live streaming & show-calling",
      "BMC, fire, and venue compliance"
    ],
    faqs: [
      {
        question: "Which Mumbai venues does Pan Eventz produce corporate events at?",
        answer:
          "We regularly produce conferences, dealer meets, and galas at Jio World Convention Centre (BKC), NESCO (Goregaon), The Taj Mahal Palace (Colaba), The St. Regis (Lower Parel), Taj Lands End (Bandra), and JW Marriott Juhu."
      },
      {
        question: "How early should we book Pan Eventz for a Mumbai corporate summit?",
        answer:
          "For large conferences (500+ delegates) we recommend 6 to 10 weeks lead time for venue blocking, custom stage fabrication, and AV design. Smaller leadership meetings can be turned around in 2 to 3 weeks."
      },
      {
        question: "Do you handle end-to-end AV, stage fabrication, and permissions?",
        answer:
          "Yes. Our Mumbai production house manages stage carpentry, line-array audio, intelligent lighting, LED screens, show-calling, and all required venue and civic clearances."
      }
    ]
  },
  {
    slug: "luxury-wedding-planner-mumbai",
    serviceSlug: "wedding",
    cue: "Mumbai · Weddings",
    metaTitle: "Luxury Wedding Planner in Mumbai | Pan Eventz",
    metaDescription:
      "Bespoke luxury wedding planner in Mumbai for palatial mandaps, sangeet production, celebrity entertainment, and destination weddings in Alibaug, Udaipur, and Goa.",
    h1: "Luxury Wedding Planner in Mumbai",
    subtitle: "Sangeet · Mandap Architecture · Hospitality",
    lede: "Architectural wedding sets, concert-grade sangeet lighting, and warm guest hospitality across Mumbai's iconic sea-facing palaces and Alibaug estates.",
    bodyParagraphs: [
      "From multi-day celebrations at The Taj Mahal Palace and Taj Lands End to private coastal estates in Alibaug, Pan Eventz designs and produces luxury weddings with theatrical poise and calm execution.",
      "Our team pairs bespoke floral and architectural mandap design with arena-grade sangeet sound and lighting, artist booking, RSVP concierge, and airport-to-suite guest logistics."
    ],
    venues: [
      "The Taj Mahal Palace, Colaba",
      "Taj Lands End, Bandra",
      "JW Marriott Mumbai Juhu",
      "The St. Regis Mumbai",
      "Turf Club & Mahalaxmi Lawns",
      "Private Luxury Estates in Alibaug"
    ],
    deliverables: [
      "Concept, moodboards & architectural mandap design",
      "Concert-grade sangeet stage, sound & lighting",
      "Celebrity performers, live bands & DJs",
      "24/7 guest hospitality, transfers & RSVP desk",
      "Vendor curation, timelines & family concierge",
      "Seamless coordination with your photography & film crew"
    ],
    faqs: [
      {
        question: "Does Pan Eventz plan both Mumbai city weddings and Alibaug/destination weddings?",
        answer:
          "Yes. While our headquarters and fabrication workshops are in Mumbai, we plan and produce luxury weddings across Mumbai, Alibaug, Lonavala, Udaipur, Jaipur, Goa, and international destinations."
      },
      {
        question: "Can Pan Eventz handle sangeet entertainment and celebrity artist bookings?",
        answer:
          "Yes. With 30+ years in live entertainment production, we handle artist contracting, technical riders, sound/lighting design, and choreography support for sangeet and reception nights."
      }
    ]
  },
  {
    slug: "live-concert-production-mumbai",
    serviceSlug: "live-entertainment",
    cue: "Mumbai · Live Production",
    metaTitle: "Live Concert & Arena Production Company in Mumbai | Pan Eventz",
    metaDescription:
      "Arena-scale live concert production in Mumbai: stage rigging, timecoded intelligent lighting, line-array audio, and festival logistics at MMRDA, NSCI Dome, and Jio World.",
    h1: "Live Concert & Arena Production in Mumbai",
    subtitle: "Festivals · Arenas · Artist Management",
    lede: "Full technical direction, touring-grade sound and lighting rigs, crowd flow, and artist hospitality for Mumbai's largest live stages.",
    bodyParagraphs: [
      "Producing a live concert or festival in Mumbai demands tight load-in windows, touring-grade audio-visual engineering, and airtight crowd and safety protocols.",
      "Pan Eventz brings three decades of live show experience across MMRDA Grounds, NSCI Dome, Mahalaxmi Racecourse, and Jio World Garden — delivering arena-ready rigging, timecoded lighting, SFX, and backstage artist management."
    ],
    venues: [
      "MMRDA Grounds, BKC",
      "Jio World Garden, BKC",
      "NSCI Dome (Sardar Vallabhbhai Patel Stadium), Worli",
      "Mahalaxmi Racecourse",
      "NESCO Hall, Goregaon",
      "Shanmukhananda Auditorium, Sion"
    ],
    deliverables: [
      "Touring-grade line-array PA & FOH/monitor engineering",
      "Timecoded intelligent lighting, lasers & cryo/pyro SFX",
      "Truss rigging, structural load certification & barricading",
      "Artist booking, green rooms & technical rider fulfillment",
      "Ticketing gates, VIP lounges & crowd management",
      "Police, traffic, fire, PPL/IPRS & BMC clearances"
    ],
    faqs: [
      {
        question: "Do you manage technical riders and sound/lighting for international and Bollywood artists?",
        answer:
          "Yes. We fulfill full FOH/monitor audio, backline, LED wall, and timecoded lighting riders for touring Bollywood and international headliners in Mumbai."
      },
      {
        question: "Can Pan Eventz handle Mumbai concert permissions and safety compliance?",
        answer:
          "Yes, we coordinate structural stability certificates, fire NOCs, sound limit compliance, and venue security plans."
      }
    ]
  },
  {
    slug: "brand-launch-agency-mumbai",
    serviceSlug: "awards-launches",
    cue: "Mumbai · Launches & Awards",
    metaTitle: "Brand Launch & Award Show Production Agency in Mumbai | Pan Eventz",
    metaDescription:
      "Experiential brand launch and award show production agency in Mumbai. Media reveals, kinetic stages, and red-carpet ceremonies across BKC, Worli, and South Mumbai.",
    h1: "Brand Launches & Award Shows in Mumbai",
    subtitle: "Product Reveals · Red Carpets · Activations",
    lede: "High-impact product reveals, televised award ceremonies, and experiential brand activations built for press, creators, and live audiences.",
    bodyParagraphs: [
      "Mumbai is India's media and brand capital. When you launch a flagship product or host an industry award night, the physical stage and every camera angle must command attention.",
      "Pan Eventz designs kinetic reveal mechanisms, broadcast-lit red carpets, VIP press zones, and interactive brand installations that turn live launches into earned media momentum."
    ],
    venues: [
      "Jio World Drive & Convention Centre, BKC",
      "Famous Studios & Mehboob Studio",
      "The St. Regis Mumbai, Lower Parel",
      "Dome SVP Stadium, Worli",
      "Taj Lands End, Bandra",
      "Ballard Estate & Heritage South Mumbai Venues"
    ],
    deliverables: [
      "Custom kinetic reveal engineering & product plinths",
      "Broadcast-grade red carpet & media step-and-repeat",
      "Show scripting, AV cues & teleprompter direction",
      "Experiential brand zones & creator photo-ops",
      "VIP, celebrity & press hospitality desks",
      "Same-night highlight reels & digital amplification"
    ],
    faqs: [
      {
        question: "What types of brand launches does Pan Eventz produce in Mumbai?",
        answer:
          "We produce automotive reveals, luxury fashion & jewellery showcases, consumer tech launches, real-estate previews, and annual industry award ceremonies."
      },
      {
        question: "Can you build custom reveal mechanics and interactive brand installations?",
        answer:
          "Yes. Our Mumbai fabrication and technical teams engineer motorized reveals, projection mapping, interactive LED tunnels, and custom scenic builds."
      }
    ]
  }
];

export function findMumbaiPage(slug: string) {
  return MUMBAI_CITY_PAGES.find((p) => p.slug === slug);
}
