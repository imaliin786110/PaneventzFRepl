export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityLandingConfig {
  slug: string;
  city?: string;
  serviceSlug: "corporate" | "wedding" | "live-entertainment" | "awards-launches" | "private-experiences";
  cue: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  lede: string;
  sectionHeading: string;
  proofNote: string;
  bodyParagraphs: string[];
  venues: string[];
  deliverables: string[];
  faqs: CityFaq[];
}

export const MUMBAI_CITY_PAGES: CityLandingConfig[] = [
  {
    slug: "mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai HQ · Est. 1994",
    metaTitle: "Event Management Company in Mumbai | Pan Eventz",
    metaDescription:
      "Pan Eventz is a Mumbai-headquartered event management & technical production company (30+ years, 2,500+ shows) for corporate summits, luxury weddings, live concerts, and AV rentals.",
    h1: "Event Management Company in Mumbai",
    subtitle: "BKC · South Mumbai · Bandra–Worli · Juhu · Goregaon · Navi Mumbai",
    lede: "Headquartered in Mumbai with 30+ years of live production leadership under Imran Mirza — creative direction, in-house staging, sound, lighting, and execution across every Mumbai neighbourhood.",
    sectionHeading: "One Mumbai production house across every neighbourhood",
    proofNote: "Delivered 2,500+ productions since 1994 including Reliance 40 Years Anniversary, Reliance Jio Launch, Topspin Spinnathon, and Rotary galas.",
    bodyParagraphs: [
      "As a full-service event management company in Mumbai, Pan Eventz designs, fabricates, and executes high-stakes events under one roof — serving BKC, South Mumbai (Colaba, Nariman Point, Cuffe Parade), Bandra, Worli, Lower Parel, Juhu, Andheri, Goregaon, Powai, Thane, Navi Mumbai, and Alibaug.",
      "Because our carpentry workshop, German line-array audio, intelligent lighting, and P2.6/P3.9 LED inventory sit in Mumbai, corporate and wedding clients get single-vendor accountability, faster overnight load-ins, and predictable budgets."
    ],
    venues: [
      "BKC: Jio World Convention Centre, Jio World Garden, MMRDA, Trident & Sofitel",
      "South Mumbai: The Taj Mahal Palace, The Oberoi, Trident Nariman Point & NCPA",
      "Bandra & Worli: Taj Lands End, The St. Regis, Four Seasons, NSCI Dome & Mahalaxmi",
      "Juhu & Andheri: JW Marriott Juhu, Sahara Star, JW Marriott Sahar & The Lalit",
      "Goregaon & Powai: NESCO Bombay Exhibition Centre, Westin Powai Lake & Film City",
      "Alibaug, Thane & Navi Mumbai: Alibaug Villas, DY Patil Stadium & CIDCO Vashi"
    ],
    deliverables: [
      "Corporate summits, conferences, dealer meets & annual days",
      "Luxury weddings in Mumbai & speedboat-access Alibaug estates",
      "Live concerts, college fests & stadium sports production",
      "Brand launches, fashion runways & red-carpet award shows",
      "Sound systems (₹15,000+transport), stage, lighting & LED walls",
      "BMC, fire, police, PPL/IPRS & structural stability compliance"
    ],
    faqs: [
      {
        question: "Which areas of Mumbai does Pan Eventz cover?",
        answer:
          "We operate across all of Mumbai Metropolitan Region — South Mumbai, Worli, Lower Parel, Bandra, BKC, Juhu, Andheri, Goregaon, Powai, Dadar, Chembur, Thane, Navi Mumbai, and Alibaug."
      },
      {
        question: "Why hire an in-house Mumbai production company instead of separate vendors?",
        answer:
          "With stage fabrication, sound, lighting, LED walls, and show-calling under one Mumbai team, you avoid vendor delays, load-in conflicts, and hidden middleman markups."
      }
    ]
  },
  {
    slug: "corporate-event-management-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · Enterprise & Corporate",
    metaTitle: "Corporate Event Management Company in Mumbai | Pan Eventz",
    metaDescription:
      "Turnkey corporate event management in Mumbai for leadership summits, annual days, R&R award nights, and townhalls at Jio World BKC, NESCO, Taj, and St. Regis.",
    h1: "Corporate Event Management in Mumbai",
    subtitle: "Summits · Annual Days · R&R Galas · Townhalls",
    lede: "Enterprise conferences, employee annual days, and CXO leadership summits across BKC, Lower Parel, Worli, and South Mumbai.",
    sectionHeading: "Built for enterprise stakes and boardroom precision",
    proofNote: "Trusted by enterprise leaders for flagship milestones including Reliance 40 Years Anniversary, Reliance Jio Launch, and Richa Housing.",
    bodyParagraphs: [
      "Pan Eventz produces high-stakes corporate summits, leadership offsites, shareholder meetings, and annual employee galas across Mumbai. Led by Imran Mirza with 30+ years of production discipline, our teams handle 3D stage architecture, keynote teleprompters, live streaming, and hospitality.",
      "Whether hosting 3,000 delegates at Jio World Convention Centre in BKC, an Annual Day at NESCO Goregaon, or an intimate CXO roundtable at The Taj Mahal Palace, every cue is rehearsed to the second."
    ],
    venues: [
      "Jio World Convention Centre, BKC",
      "NESCO Bombay Exhibition Centre, Goregaon",
      "The Taj Mahal Palace, Colaba & The Oberoi, Nariman Point",
      "The St. Regis Mumbai, Lower Parel & Four Seasons, Worli",
      "Taj Lands End, Bandra & JW Marriott Sahar",
      "The Westin Powai Lake & Renaissance"
    ],
    deliverables: [
      "3D stage design, custom fabrication & wide-format LEDs",
      "Broadcast-grade conference audio, wireless mics & lighting",
      "Executive registration, QR badges & airport hospitality",
      "R&R award scripting, emcees, live bands & DJs",
      "Multi-camera hybrid townhall live streaming",
      "Venue, fire & civic compliance across Mumbai"
    ],
    faqs: [
      {
        question: "How early should we book Pan Eventz for a Mumbai corporate summit or annual day?",
        answer:
          "For large conferences (500+ delegates) we recommend 6 to 8 weeks lead time for custom stage fabrication and AV design. Townhalls and leadership meetings can be turned around in 1 to 2 weeks."
      },
      {
        question: "Can Pan Eventz handle both AV production and employee entertainment together?",
        answer:
          "Yes. We deliver stage, LED, sound, lighting, show-calling, emcees, and live bands/DJs as one turnkey Mumbai package."
      }
    ]
  },
  {
    slug: "conference-dealer-meet-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · Conferences & Exhibitions",
    metaTitle: "Conference, Exhibition Stall & Dealer Meet Organizer in Mumbai | Pan Eventz",
    metaDescription:
      "Expert conference, trade exhibition booth fabrication, and dealer meet organizer in Mumbai at NESCO Goregaon, Jio World BKC, and CIDCO Vashi.",
    h1: "Conferences, Expos & Dealer Meets in Mumbai",
    subtitle: "Exhibition Stalls · Trade Shows · Channel Partner Meets",
    lede: "Custom 3D exhibition pavilions, multi-track conference AV, and end-to-end outstation dealer hospitality at NESCO, Jio World, and airport hotels.",
    sectionHeading: "Exhibition booths and multi-city dealer logistics under one roof",
    proofNote: "In-house Mumbai carpentry, metal fabrication, and AV engineering for NESCO Goregaon and Jio World BKC exhibitors.",
    bodyParagraphs: [
      "At Mumbai trade expos and national dealer meets, booth design and delegate logistics make or break ROI. Pan Eventz fabricates custom island stalls, double-decker pavilions, and interactive product demo zones while managing airport hotel blocks and QR check-ins.",
      "From NESCO Bombay Exhibition Centre in Goregaon and Jio World Convention Centre in BKC to CIDCO Vashi and Sahar airport hotels, one team owns fabrication, multi-room AV, and gala evenings."
    ],
    venues: [
      "NESCO Bombay Exhibition Centre, Goregaon East",
      "Jio World Convention Centre, BKC",
      "CIDCO Exhibition & Convention Centre, Vashi",
      "Sahara Star & JW Marriott Sahar (Airport Corridor)",
      "The Westin Powai Lake & The Lalit Mumbai",
      "World Trade Centre, Cuffe Parade"
    ],
    deliverables: [
      "Custom 3D exhibition stall design & in-house fabrication",
      "Plenary stage + multi-track breakout room AV",
      "Outstation dealer hotel blocks, airport transfers & QR badges",
      "Dealer reward nights, trophy ceremonies & gala dinners",
      "Integrated P2.6 LED kiosks & product display plinths",
      "NESCO & Jio World exhibitor guideline approvals"
    ],
    faqs: [
      {
        question: "Do you handle both exhibition stall fabrication and dealer conference production?",
        answer:
          "Yes. Our Mumbai workshop builds custom exhibition booths for NESCO and Jio World, and our production team runs plenary conferences, hotel rooming, and gala dinners."
      }
    ]
  },
  {
    slug: "luxury-wedding-planner-mumbai",
    city: "Mumbai",
    serviceSlug: "wedding",
    cue: "Mumbai & Alibaug · Luxury Weddings",
    metaTitle: "Luxury Wedding Planner in Mumbai & Alibaug | Pan Eventz",
    metaDescription:
      "Bespoke luxury wedding planner in Mumbai and Alibaug for palatial mandaps, concert-grade sangeet nights, celebrity artists, and warm guest hospitality.",
    h1: "Luxury Wedding Planner in Mumbai & Alibaug",
    subtitle: "Architectural Mandaps · Sangeet Production · Hospitality",
    lede: "Sea-facing palace weddings in South Mumbai & Bandra and private estate celebrations in Alibaug — designed with theatrical poise and calm execution.",
    sectionHeading: "Architectural wedding sets and warm Mumbai hospitality",
    proofNote: "Three decades of live show production applied to multi-day Mumbai and Alibaug celebrations.",
    bodyParagraphs: [
      "From grand ballroom celebrations at The Taj Mahal Palace, Taj Lands End, and The St. Regis to speedboat-access private coastal villas in Alibaug, Pan Eventz designs and produces luxury weddings with complete calm.",
      "We pair bespoke floral and architectural mandap design with arena-grade sangeet sound and lighting, celebrity artist bookings, Ro-Ro/speedboat logistics for Alibaug, and 24/7 family concierge."
    ],
    venues: [
      "The Taj Mahal Palace, Colaba & The Oberoi, Nariman Point",
      "Taj Lands End, Bandra & JW Marriott Juhu",
      "The St. Regis Mumbai & Four Seasons, Worli",
      "Turf Club & Mahalaxmi Lawns",
      "Private Coastal Villas & Radisson Blu, Alibaug",
      "Thane Upvan/Yeoor Lawns & Chembur/Acres Club"
    ],
    deliverables: [
      "Bespoke moodboards & architectural mandap fabrication",
      "Concert-grade sangeet stage, sound & intelligent lighting",
      "Celebrity performers, live bands, folk acts & DJs",
      "24/7 guest hospitality, airport/jetty transfers & RSVP desk",
      "Weather-backup clear-span glasshouse structures",
      "Unified timeline with our wedding photography division"
    ],
    faqs: [
      {
        question: "Does Pan Eventz handle Alibaug villa weddings from Mumbai?",
        answer:
          "Yes. We coordinate Mandwa speedboat guest transfers, Ro-Ro ferries for decor/AV trucks, silent DG power, and weather-proof glasshouse structures in Alibaug."
      },
      {
        question: "Can we book celebrity artists and sangeet production through Pan Eventz?",
        answer:
          "Yes. We handle artist contracting, technical riders, sound/lighting rigs, and choreography support for sangeet and reception nights."
      }
    ]
  },
  {
    slug: "wedding-photography-videography-mumbai",
    city: "Mumbai",
    serviceSlug: "wedding",
    cue: "Mumbai · Wedding Photography & Films",
    metaTitle: "Luxury Wedding Photography & Videography in Mumbai | Pan Eventz",
    metaDescription:
      "Editorial candid wedding photography, 4K cinematic wedding films, drone coverage, and pre-wedding shoots in Mumbai — powered by our dedicated studio Paneventz.in.",
    h1: "Wedding Photography & Videography in Mumbai",
    subtitle: "Candid Photography · 4K Wedding Films · Pre-Wedding",
    lede: "Timeless editorial wedding photography and cinema-grade 4K wedding films in Mumbai — explore our dedicated photography & film studio at Paneventz.in.",
    sectionHeading: "Cinema-grade wedding storytelling in Mumbai",
    proofNote: "Operated by Pan Eventz's dedicated wedding cinema division at Paneventz.in with full color-grading and heirloom album craft.",
    bodyParagraphs: [
      "Every sangeet, phera, and reception in Mumbai deserves storytelling that feels like cinema, not stock poses. Our dedicated wedding photography and film division — Paneventz.in — documents luxury weddings across The Taj Mahal Palace, Taj Lands End, The St. Regis, JW Marriott Juhu, and Alibaug.",
      "From documentary candid coverage and multi-cam 4K wedding trailers to same-day sangeet edits, licensed drone aerials, and archival albums, our crew works seamlessly alongside your wedding planners."
    ],
    venues: [
      "The Taj Mahal Palace, Colaba",
      "Taj Lands End & Bandstand, Bandra",
      "The St. Regis Mumbai & Four Seasons Worli",
      "JW Marriott Juhu & Sahara Star",
      "Alibaug Coastal Estates & Villas",
      "South Mumbai Heritage Clubs & Lawns"
    ],
    deliverables: [
      "Editorial candid & traditional wedding photography",
      "4K cinema-grade wedding films & teasers",
      "Pre-wedding shoots across Mumbai & Alibaug",
      "Same-day edit (SDE) reels for reception screening",
      "Licensed drone aerials & multi-cam sangeet coverage",
      "Private digital gallery & AI face-search on Paneventz.in"
    ],
    faqs: [
      {
        question: "Where can I view full Mumbai wedding photography portfolios & packages?",
        answer:
          "Visit our dedicated wedding photography and film studio at https://paneventz.in/wedding-photographer-mumbai and https://paneventz.in/galleries."
      },
      {
        question: "Can we bundle wedding planning on PanEventz.com with photography on Paneventz.in?",
        answer:
          "Yes. Booking planning and photography together ensures stage lighting is camera-true and timelines stay effortless."
      }
    ]
  },
  {
    slug: "live-concert-production-mumbai",
    city: "Mumbai",
    serviceSlug: "live-entertainment",
    cue: "Mumbai · Concerts, Fests & Sports",
    metaTitle: "Live Concert, College Fest & Sports Event Production in Mumbai | Pan Eventz",
    metaDescription:
      "Arena-scale live concert, college festival, and sports tournament production in Mumbai at MMRDA, NSCI Dome, Jio World Garden, Wankhede, and DY Patil Stadium.",
    h1: "Live Concerts, College Fests & Sports in Mumbai",
    subtitle: "Arena Concerts · College Fests · Stadium Sports",
    lede: "Touring-grade line-array audio, timecoded lighting, artist management, and crowd safety for Mumbai's biggest concerts, college fests, and sports spectacles.",
    sectionHeading: "Arena-scale engineering since 1994",
    proofNote: "Backed by 30+ years of live show experience including college events with Aamir Khan, Topspin Spinnathon, and stadium productions.",
    bodyParagraphs: [
      "Producing a live concert, college festival, or sports tournament in Mumbai demands tight load-in windows, touring-grade audio-visual engineering, and airtight crowd safety.",
      "Pan Eventz delivers arena-ready trussing, German line-array PA, timecoded intelligent lighting, perimeter sports branding, and artist hospitality across MMRDA Grounds, NSCI Dome, DY Patil Stadium, Wankhede, Shanmukhananda, and Mumbai university campuses."
    ],
    venues: [
      "MMRDA Grounds & Jio World Garden, BKC",
      "NSCI Dome (SVP Stadium) & Mahalaxmi Racecourse",
      "DY Patil Stadium, Wankhede & Brabourne (CCI)",
      "Mumbai Football Arena, Andheri & Campus Grounds",
      "Shanmukhananda Hall, Sion & Rangsharda, Bandra",
      "NESCO Halls & Suburban Festival Grounds"
    ],
    deliverables: [
      "Touring-grade line-array PA & FOH/monitor engineering",
      "Timecoded intelligent lighting, lasers & pyro/cryo SFX",
      "Truss rigging, barricading & structural stability certs",
      "Bollywood, indie & international artist rider fulfillment",
      "Corporate cricket/football leagues & marathon fan zones",
      "Police, traffic, fire, PPL/IPRS & BMC clearances"
    ],
    faqs: [
      {
        question: "Do you handle technical riders and permissions for Mumbai concerts and college fests?",
        answer:
          "Yes. We fulfill full artist sound/lighting/LED riders and coordinate structural stability, fire NOC, sound limit, and venue safety clearances."
      }
    ]
  },
  {
    slug: "brand-launch-agency-mumbai",
    city: "Mumbai",
    serviceSlug: "awards-launches",
    cue: "Mumbai · Launches, Fashion & Awards",
    metaTitle: "Brand Launch, Fashion Show & Award Show Agency in Mumbai | Pan Eventz",
    metaDescription:
      "Experiential brand launches, fashion runway production, and televised red-carpet award ceremonies in Mumbai across Jio World, St. Regis, Famous Studios & Ballard Estate.",
    h1: "Brand Launches, Fashion & Award Shows in Mumbai",
    subtitle: "Product Reveals · Couture Runways · Red Carpets",
    lede: "Kinetic product reveals, glossy fashion runways, and broadcast-lit award nights engineered for press, creators, and live audiences in Mumbai.",
    sectionHeading: "Built for cameras, press, and unforgettable reveals",
    proofNote: "Produced high-profile launches including Reliance Jio Launch and red-carpet galas across Mumbai's premier venues.",
    bodyParagraphs: [
      "Mumbai is India's media and luxury capital. Whether revealing a flagship car or tech product, staging a designer runway, or running a televised industry award ceremony, every camera angle and lighting cue matters.",
      "Pan Eventz fabricates motorized reveal plinths, mirror-finish catwalks, CRI-95 photography grids, and red-carpet press bays across BKC, Worli, Lower Parel, and South Mumbai studios."
    ],
    venues: [
      "Jio World Drive & Convention Centre, BKC",
      "The St. Regis Mumbai & Four Seasons, Worli",
      "Famous Studios & Mehboob Studio, Bandra",
      "The Taj Mahal Palace & Ballard Estate, South Mumbai",
      "Dome SVP Stadium, Worli",
      "JW Marriott Sahar & Taj Lands End"
    ],
    deliverables: [
      "Kinetic reveal engineering, plinths & projection mapping",
      "Gloss/acrylic fashion runways & backstage garment bays",
      "Broadcast-lit red carpets & media step-and-repeat walls",
      "Show scripting, teleprompters & presenter cueing",
      "VIP, celebrity & press hospitality desks",
      "Multi-cam capture & same-night highlight reels"
    ],
    faqs: [
      {
        question: "Can Pan Eventz build custom reveal mechanics and fashion runways in Mumbai?",
        answer:
          "Yes. Our Mumbai workshop fabricates motorized product reveals, interactive LED tunnels, glossy fashion catwalks, and broadcast-lit award stages."
      }
    ]
  },
  {
    slug: "private-party-planner-mumbai",
    city: "Mumbai",
    serviceSlug: "private-experiences",
    cue: "Mumbai · Private Celebrations",
    metaTitle: "Luxury Private Party & Milestone Planner in Mumbai | Pan Eventz",
    metaDescription:
      "Discreet luxury private party planner in Mumbai for milestone birthdays, 25th/50th anniversaries, yacht soirees, and estate dinners in South Mumbai, Bandra, Juhu & Alibaug.",
    h1: "Private Party & Milestone Planner in Mumbai",
    subtitle: "Private Soirees · Anniversaries · Yachts & Villas",
    lede: "Bespoke, NDA-discreet milestone celebrations, curated dining tablescapes, and intimate live music across South Mumbai, Bandra, Juhu, and Alibaug.",
    sectionHeading: "Intimate luxury with zero-trace execution",
    proofNote: "Trusted by Mumbai families and hosts for private residence, yacht, and Alibaug villa celebrations.",
    bodyParagraphs: [
      "Milestone birthdays, silver and golden anniversaries, and private family dinners demand warmth, taste, and absolute privacy. Pan Eventz transforms Malabar Hill bungalows, sea-facing Bandra penthouses, private yachts, and Alibaug villas.",
      "From warm candlelit architectural lighting and acoustic jazz/Sufi ensembles to curated bar coordination and discreet valet security, every detail runs quietly."
    ],
    venues: [
      "Private Residences in Malabar Hill, Worli & Bandra",
      "Alibaug Coastal Villas & Mandwa Estates",
      "The Taj Mahal Palace Chambers & Private Salons",
      "Soho House Mumbai, Juhu & Yacht Charters",
      "The Acres Club & Chembur Gymkhana",
      "Four Seasons Private Dining & Rooftops"
    ],
    deliverables: [
      "Bespoke floral styling, tablescapes & lounge decor",
      "Intimate live bands, acoustic acts & private DJs",
      "Warm architectural & candlelit event lighting",
      "Discreet guest accreditation, security & valet ops",
      "Curated bar, sommelier & fine-dining coordination",
      "Clean overnight setup and zero-trace wrap"
    ],
    faqs: [
      {
        question: "Do you organize private parties at home or on yachts in Mumbai?",
        answer:
          "Yes. We regularly transform private bungalows, penthouses, yachts off Gateway of India, and Alibaug villas with full decor, sound, lighting, and hospitality."
      }
    ]
  },
  {
    slug: "sound-system-rental-mumbai",
    city: "Mumbai",
    serviceSlug: "live-entertainment",
    cue: "Mumbai · Sound Rental (₹15,000 + Transport)",
    metaTitle: "Sound System Rental in Mumbai Starting ₹15,000 + Transport | Pro Mic & Mixer | Pan Eventz",
    metaDescription:
      "Professional sound system on rent in Mumbai starting from ₹15,000 + transportation with wireless mics, multi-channel mixer, powered PA speakers, DJs, and on-site audio engineer.",
    h1: "Sound System Rental in Mumbai (₹15,000 + Transport)",
    subtitle: "Pro Wireless Mics · Audio Mixer · DJ & Line-Array Upgrades",
    lede: "Crystal-clear PA sound systems on rent in Mumbai starting at ₹15,000 + transportation — complete with professional wireless microphones, multi-channel mixer, and an on-site sound technician.",
    sectionHeading: "Transparent Mumbai sound packages from house parties to arenas",
    proofNote: "In-house Mumbai audio inventory with Shure/Sennheiser wireless mics, digital mixers, Pioneer DJ consoles, and German line-array rigs.",
    bodyParagraphs: [
      "Whether you are hosting a corporate townhall in BKC, a sangeet or mehendi in Juhu, a product launch in Lower Parel, or a private house party in South Mumbai, Pan Eventz provides distortion-free sound system rentals starting from ₹15,000 + transportation.",
      "Our ₹15,000 + transportation starter package includes 2 powered PA speakers on stands, a professional multi-channel mixer, 2 wireless handheld/lapel microphones, cabling, and a trained Mumbai sound technician from setup to wrap. Need heavier bass, Pioneer DJ consoles, or full concert line-arrays? We scale seamlessly — transportation is billed separately based on your Mumbai venue distance."
    ],
    venues: [
      "Corporate Offices & Townhalls in BKC & Lower Parel",
      "Banquets & Hotels in Bandra, Juhu & Andheri",
      "South Mumbai Clubs, Colaba & Nariman Point",
      "Private Bungalows, Penthouses & Alibaug Villas",
      "NESCO Goregaon, Powai & Thane Convention Halls",
      "Outdoor Lawns, Rooftops & Exhibitions across Mumbai"
    ],
    deliverables: [
      "Starter PA Package: ₹15,000 + transportation (2 tops + mixer + 2 wireless mics + engineer)",
      "Sangeet & Party Upgrade: Dual subwoofers + Pioneer DJ console + dance-floor lights",
      "Conference Audio: Shure/Sennheiser lapel, podium & headset mics + feedback control",
      "Concert Scale: German line-array PA, stage monitors & digital FOH mixing",
      "Dedicated on-site Mumbai sound engineer throughout the event",
      "Clean cabling, speaker stands & decibel-compliant setup"
    ],
    faqs: [
      {
        question: "What is included in the ₹15,000 + transportation sound system package in Mumbai?",
        answer:
          "It includes 2 powered PA speakers on stands, a professional multi-channel audio mixer, 2 wireless microphones, all audio cabling, on-site setup, and a sound technician. Transportation is charged separately based on your Mumbai venue."
      },
      {
        question: "Can we add a DJ, extra wireless mics, or heavy subwoofers?",
        answer:
          "Yes. You can add subwoofers, extra Shure/Sennheiser handheld or lapel mics, stage monitors, Pioneer DJ consoles, and an experienced Mumbai DJ."
      },
      {
        question: "Which areas of Mumbai do you deliver sound systems to?",
        answer:
          "We deliver across South Mumbai, Colaba, Worli, Lower Parel, Bandra, BKC, Juhu, Andheri, Goregaon, Powai, Dadar, Chembur, Thane, and Navi Mumbai."
      }
    ]
  },
  {
    slug: "stage-setup-fabrication-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · Stage, Truss & German Hangers",
    metaTitle: "Stage Setup, Truss, German Hanger & Fabrication in Mumbai | Pan Eventz",
    metaDescription:
      "Custom 3D stage setup, aluminum box trussing, monsoon-proof German hangers, glasshouses, fashion ramps, and wedding mandap fabrication in Mumbai.",
    h1: "Stage Setup, Truss & Fabrication in Mumbai",
    subtitle: "3D Stages · German Hangers · Box Trussing · Ramps",
    lede: "In-house 3D stage design, precision carpentry, monsoon-proof German hangers, and certified aluminum box trussing built in Mumbai.",
    sectionHeading: "Engineered in our Mumbai workshop for rapid overnight load-in",
    proofNote: "Structural stability-certified staging and clear-span outdoor structures for Mumbai's largest indoor and coastal venues.",
    bodyParagraphs: [
      "Great events start with rock-solid staging. Pan Eventz's Mumbai fabrication workshop engineers custom wooden and steel platforms, curved LED stage facades, fashion runways, exhibition pavilions, and heavy-duty aluminum box truss roofs.",
      "For outdoor Mumbai lawns and monsoon events, we also supply clear-span German hangers, AC glasshouse domes, and raised wooden deck flooring — all load-tested and finished with clean masking."
    ],
    venues: [
      "Jio World Convention Centre & Garden, BKC",
      "NESCO Bombay Exhibition Centre, Goregaon",
      "MMRDA Grounds, NSCI Dome & Mahalaxmi Racecourse",
      "The Taj Mahal Palace, St. Regis & Taj Lands End",
      "JW Marriott Juhu, Sahara Star & Powai Resorts",
      "Outdoor Lawns in Bandra, Thane, Navi Mumbai & Alibaug"
    ],
    deliverables: [
      "3D CAD stage renders & structural elevation plans",
      "Custom CNC carpentry, acrylic & scenic fabrication",
      "Heavy-duty aluminum box trussing & goalposts",
      "Monsoon-proof German hangers & AC glasshouse tents",
      "Modular risers, fashion ramps, catwalks & masking",
      "Structural stability certification & overnight load-in"
    ],
    faqs: [
      {
        question: "Do you provide monsoon-proof German hangers and glasshouses in Mumbai?",
        answer:
          "Yes. We supply clear-span German hangers, waterproof pagodas, AC glasshouse wedding pavilions, and raised wooden deck flooring across Mumbai."
      },
      {
        question: "How fast can you deploy modular stage and trussing in Mumbai?",
        answer:
          "Standard modular stages, risers, and aluminum box trussing can be deployed within 24 to 48 hours across Mumbai."
      }
    ]
  },
  {
    slug: "event-lighting-rental-mumbai",
    city: "Mumbai",
    serviceSlug: "live-entertainment",
    cue: "Mumbai · Intelligent Lighting",
    metaTitle: "Event, Stage, Wedding & Concert Lighting Rental in Mumbai | Pan Eventz",
    metaDescription:
      "Professional event lighting rental in Mumbai: Sharpy beams, moving heads, CRI-95 runway/keynote lights, architectural uplighting, fairy canopies, and DMX operators.",
    h1: "Event & Stage Lighting Rental in Mumbai",
    subtitle: "Moving Heads · Timecoded Shows · Architectural Glow",
    lede: "Touring-grade intelligent stage lighting, warm architectural uplighting, and GrandMA / DMX programming for Mumbai concerts, weddings, fashion shows, and galas.",
    sectionHeading: "Lighting designed for both the room and the camera",
    proofNote: "High-CRI broadcast key lighting and timecoded DMX concert rigs operated by veteran Mumbai lighting directors.",
    bodyParagraphs: [
      "Lighting defines how a room feels in person and how it looks on camera. Pan Eventz supplies Sharpy beams, spot/wash moving heads, CRI-95 keynote and fashion runway lights, fairy-light canopies, and architectural facade uplighting across Mumbai.",
      "Our lighting directors program timecoded cues for concerts, sangeet performances, and product reveals so every beat and speaker lands in the right light."
    ],
    venues: [
      "Concerts & Arenas: MMRDA, NSCI Dome & Jio World Garden",
      "Corporate Ballrooms: St. Regis, Taj & JW Marriott",
      "Wedding Lawns & Heritage Palaces in South Mumbai & Bandra",
      "Fashion Runways, Brand Launches & Film Studios",
      "Private Bungalows, Rooftops & Alibaug Villas",
      "Exhibitions & Trade Pavilions at NESCO Goregaon"
    ],
    deliverables: [
      "Sharpy beams, spot/wash moving heads & blinders",
      "CRI-95 broadcast-friendly key lighting for speakers & runways",
      "Architectural uplighting, pin-spots & fairy-light canopies",
      "DMX / timecoded lighting console & on-site operator",
      "Haze, fog, cold-spark & CO2 atmospheric SFX",
      "Power distribution, cabling & silent DG coordination"
    ],
    faqs: [
      {
        question: "Do your Mumbai lighting rentals include a lighting designer and DMX operator?",
        answer:
          "Yes. Every stage or concert lighting setup includes rigging crew and an experienced DMX lighting operator to run live cues throughout your event."
      }
    ]
  },
  {
    slug: "led-wall-rental-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · LED Walls & Live Streaming",
    metaTitle: "LED Wall & Multi-Cam Live Streaming Rental in Mumbai | P2.6 & P3.9 | Pan Eventz",
    metaDescription:
      "P2.6 indoor and P3.9 outdoor LED wall rental plus 4K multi-camera live streaming in Mumbai — Novastar processors, Watchout media servers, and ATEM live switching.",
    h1: "LED Wall & Live Streaming Rental in Mumbai",
    subtitle: "P2.6 Indoor · P3.9 Outdoor · 4K Multi-Cam Broadcast",
    lede: "Razor-sharp P2.6 indoor and IP65 outdoor LED video walls paired with 4K multi-camera live streaming, Watchout media servers, and redundant broadcast encoders in Mumbai.",
    sectionHeading: "Flicker-free visual walls and zero-drop hybrid streaming",
    proofNote: "Calibrated Novastar/Brompton LED panels and dual-ISP bonded live streaming trusted by Mumbai corporate townhalls and arenas.",
    bodyParagraphs: [
      "From wide-screen corporate keynotes in BKC and curved concert backdrops at NSCI Dome to hybrid AGM broadcasts, Pan Eventz supplies calibrated, camera-ready P2.6 indoor and IP65 P3.9 outdoor LED walls across Mumbai.",
      "Need to stream your townhall, product launch, or wedding globally? We pair multi-camera 4K switching (ATEM/vMix) with direct mixer audio and dual-ISP/5G bonded encoders for Zoom, Teams, YouTube, and LinkedIn Live."
    ],
    venues: [
      "Jio World Convention Centre & NESCO Goregaon",
      "Taj Mahal Palace, St. Regis & JW Marriott Ballrooms",
      "MMRDA Grounds, Jio World Garden & NSCI Dome",
      "Corporate Boardrooms in BKC, Worli & Lower Parel",
      "Outdoor Wedding Lawns & Sangeet Stages",
      "Auditoriums & College Festivals across Mumbai"
    ],
    deliverables: [
      "P2.6 fine-pitch indoor & P3.9 IP65 outdoor LED walls",
      "Curved, split-screen & custom scenic LED layouts",
      "Novastar processors, Watchout & Resolume servers",
      "Multi-camera 4K IMAG & live streaming (Zoom/Teams/YouTube)",
      "Dual-ISP / bonded 5G redundant broadcast encoding",
      "Ground-stacking, truss rigging & on-site video engineers"
    ],
    faqs: [
      {
        question: "What LED pixel pitches and live streaming setups do you offer in Mumbai?",
        answer:
          "We supply P2.6 indoor and P3.9 outdoor IP65 LED walls along with 3-to-8 camera 4K live streaming, ATEM switching, and bonded-internet redundancy."
      }
    ]
  },
  {
    slug: "event-production-company-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · Full Technical Production",
    metaTitle: "Event Production Company in Mumbai | LED, AV, Stage & Rigging | Pan Eventz",
    metaDescription:
      "Turnkey technical event production house in Mumbai: stage fabrication, P2/P3 LED walls, line-array sound, intelligent lighting, show-calling, and silent DG power.",
    h1: "Event Production Company in Mumbai",
    subtitle: "Stage · LED Walls · Line-Array Audio · Lighting · Show-Calling",
    lede: "Single-vendor technical production in Mumbai — uniting custom stage fabrication, LED walls, pro sound, intelligent lighting, and veteran show-callers under one roof.",
    sectionHeading: "One technical director. Zero vendor gaps.",
    proofNote: "30+ years of live show-calling discipline partnering with direct brands, creative agencies, and wedding planners across Mumbai.",
    bodyParagraphs: [
      "Coordinating separate vendors for stage, LED, sound, and lights creates delays and finger-pointing on show day. Pan Eventz operates as a unified Mumbai technical production house with 30+ years of live show discipline.",
      "From P2.6 LED walls and Watchout media servers to line-array PA, DMX lighting, silent DG power, and show-calling, one production director owns the entire technical stack."
    ],
    venues: [
      "Jio World Convention Centre, BKC",
      "NESCO Bombay Exhibition Centre, Goregaon",
      "NSCI Dome & Mahalaxmi Racecourse",
      "The Taj Mahal Palace, St. Regis & Four Seasons",
      "JW Marriott Juhu, Sahar & Westin Powai",
      "DY Patil Stadium & CIDCO Vashi, Navi Mumbai"
    ],
    deliverables: [
      "Stage fabrication, trussing & rigging certification",
      "Fine-pitch P2.6 / P3.9 indoor & outdoor LED walls",
      "Line-array sound, wireless mics & digital mixing",
      "Intelligent concert & broadcast lighting rigs",
      "Show-calling, media server ops & teleprompters",
      "Silent DG power backup, permissions & safety"
    ],
    faqs: [
      {
        question: "Do you work with creative agencies and wedding planners as a technical production partner?",
        answer:
          "Yes. Alongside direct clients, we partner with corporate agencies, creative studios, and wedding planners across Mumbai for turnkey stage, LED, sound, and lighting execution."
      }
    ]
  }
];

export const ALL_CITY_PAGES: CityLandingConfig[] = MUMBAI_CITY_PAGES;

export function findMumbaiPage(slug: string) {
  return ALL_CITY_PAGES.find((p) => p.slug === slug);
}
