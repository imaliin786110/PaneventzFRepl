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
  bodyParagraphs: string[];
  venues: string[];
  deliverables: string[];
  faqs: CityFaq[];
}

export const MUMBAI_CITY_PAGES: CityLandingConfig[] = [
  {
    slug: "mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai HQ · All Services",
    metaTitle: "Event Management Company in Mumbai | Pan Eventz",
    metaDescription:
      "Pan Eventz is Mumbai's premier event management & production company for corporate summits, luxury weddings, live concerts, award shows, sports events, and private galas.",
    h1: "Event Management Company in Mumbai",
    subtitle: "Corporate · Weddings · Live Concerts · Launches",
    lede: "Headquartered in Mumbai with 30+ years of production leadership under Imran Mirza — turnkey creative, stage engineering, and execution across every venue in the city.",
    bodyParagraphs: [
      "As a full-service event management company in Mumbai, Pan Eventz designs, fabricates, and executes high-stakes experiences under one roof — from Jio World Convention Centre and NESCO to The Taj Mahal Palace, NSCI Dome, and Alibaug coastal estates.",
      "Explore our dedicated Mumbai service divisions below to see venue expertise, production deliverables, and past work tailored to your event format."
    ],
    venues: [
      "Jio World Convention Centre & Garden, BKC",
      "The Taj Mahal Palace, Colaba",
      "The St. Regis Mumbai, Lower Parel",
      "NESCO Bombay Exhibition Centre, Goregaon",
      "NSCI Dome & Mahalaxmi Racecourse, Worli",
      "Taj Lands End & JW Marriott Juhu"
    ],
    deliverables: [
      "Corporate summits, conferences & dealer meets",
      "Luxury & royal weddings in Mumbai & Alibaug",
      "Arena concerts, festivals & sports production",
      "Brand launches, red carpets & award ceremonies",
      "Discreet private galas & milestone celebrations",
      "In-house 3D stage, AV, lighting & permissions"
    ],
    faqs: [
      {
        question: "Why choose Pan Eventz as your event management company in Mumbai?",
        answer:
          "Pan Eventz combines 30+ years of founder Imran Mirza's live production experience with in-house stage design, German line-array audio, intelligent lighting, and deep relationships across every major 5-star hotel and convention centre in Mumbai."
      },
      {
        question: "What types of events does Pan Eventz manage in Mumbai?",
        answer:
          "We produce corporate summits and dealer meets, luxury weddings and sangeets, arena live concerts, brand product launches, televised award shows, sports tournaments, and private milestone celebrations."
      }
    ]
  },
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
  },
  {
    slug: "private-party-planner-mumbai",
    serviceSlug: "private-experiences",
    cue: "Mumbai · Private Experiences",
    metaTitle: "Luxury Private Party & Milestone Planner in Mumbai | Pan Eventz",
    metaDescription:
      "Discreet luxury private party planner in Mumbai for milestone birthdays, 25th/50th anniversaries, yacht soirees, and private estate dinners in South Mumbai, Bandra, and Alibaug.",
    h1: "Private Party & Milestone Planner in Mumbai",
    subtitle: "Private Soirees · Anniversaries · Yachts & Estates",
    lede: "Bespoke, high-discretion private celebrations, curated culinary staging, and intimate live performances across South Mumbai, Juhu, Bandra, and Alibaug.",
    bodyParagraphs: [
      "Milestone birthdays, silver and golden anniversaries, and private family soirees require warmth, taste, and complete privacy. Pan Eventz produces bespoke private experiences at heritage South Mumbai residences, sea-facing penthouses, private yachts, and Alibaug villas.",
      "From acoustic jazz ensembles and Michelin-inspired table styling to ambient architectural lighting and valet security, every detail is handled quietly behind the scenes."
    ],
    venues: [
      "Private Residences in Malabar Hill, Worli & Bandra",
      "Alibaug Coastal Villas & Private Estates",
      "The Taj Mahal Palace Chambers & Private Salons",
      "Soho House Mumbai, Juhu",
      "Luxury Yacht Charters off Gateway of India",
      "Four Seasons Private Dining & Rooftops"
    ],
    deliverables: [
      "Bespoke theme, florals & bespoke table architecture",
      "Intimate live musicians, acoustic acts & DJs",
      "Curated bar, sommelier & fine-dining coordination",
      "Discreet guest list, security & valet management",
      "Warm architectural & candlelit event lighting",
      "Turnkey setup and zero-trace post-event wrap"
    ],
    faqs: [
      {
        question: "Does Pan Eventz organize private parties at home or private estates in Mumbai?",
        answer:
          "Yes. We regularly transform private bungalows, penthouses, yachts, and Alibaug estates into bespoke celebration spaces with full sound, lighting, decor, and hospitality."
      },
      {
        question: "How do you ensure privacy for high-profile Mumbai hosts?",
        answer:
          "We operate with strict NDA-ready vendor teams, controlled guest accreditation, discreet security, and zero unauthorized social media posting."
      }
    ]
  },
  {
    slug: "award-show-production-mumbai",
    serviceSlug: "awards-launches",
    cue: "Mumbai · Award Shows",
    metaTitle: "Award Show Production Company in Mumbai | Pan Eventz",
    metaDescription:
      "End-to-end award show production company in Mumbai: red-carpet staging, broadcast lighting, LED scenic design, celebrity hospitality, and show-calling.",
    h1: "Award Show Production Company in Mumbai",
    subtitle: "Red Carpets · Broadcast Stage · Show Direction",
    lede: "Televised and corporate award ceremonies in Mumbai engineered with multi-camera lighting, dramatic winner reveals, and seamless stage choreography.",
    bodyParagraphs: [
      "An award night succeeds on pacing, visual grandeur, and flawless cueing. Pan Eventz produces industry awards, corporate excellence nights, and televised red-carpet galas across Mumbai's premier ballrooms and convention halls.",
      "Our show-callers, lighting directors, and hospitality managers synchronize VIP arrivals, media walls, presenter scripts, trophy logistics, and live entertainment acts to the second."
    ],
    venues: [
      "Jio World Convention Centre, BKC",
      "The St. Regis Mumbai Grand Ballroom",
      "Dome SVP Stadium, Worli",
      "JW Marriott Sahar & Juhu",
      "Taj Lands End Ballroom, Bandra",
      "NESCO Hall, Goregaon"
    ],
    deliverables: [
      "Broadcast-lit red carpet & press interview bays",
      "Layered LED scenic stage & timecoded winner cues",
      "Show direction, scripting & teleprompter ops",
      "Celebrity, jury & VIP green-room hospitality",
      "Live entertainment acts & house-band audio",
      "Multi-cam OB/live stream & highlight edits"
    ],
    faqs: [
      {
        question: "Can Pan Eventz handle both corporate R&R nights and large televised award shows in Mumbai?",
        answer:
          "Yes. We produce everything from 300-guest annual corporate excellence awards at 5-star ballrooms to 3,000+ seat televised industry award ceremonies."
      }
    ]
  },
  {
    slug: "sports-event-management-mumbai",
    serviceSlug: "live-entertainment",
    cue: "Mumbai · Sports Production",
    metaTitle: "Sports Event Management & Tournament Production in Mumbai | Pan Eventz",
    metaDescription:
      "Turnkey sports event management in Mumbai for corporate cricket leagues, marathons, stadium ceremonies, and fan-zone activations at Wankhede, Brabourne, and DY Patil.",
    h1: "Sports Event Management in Mumbai",
    subtitle: "Tournaments · Stadiums · Corporate Leagues",
    lede: "Stadium opening ceremonies, corporate cricket and football leagues, marathon route production, and sponsor fan zones across Mumbai.",
    bodyParagraphs: [
      "Sports events combine strict match schedules with high-energy crowd engagement. Pan Eventz manages tournament logistics, stadium branding, dugout and pitch-side production, broadcast-ready lighting, and opening/closing ceremonies across Mumbai.",
      "Whether it is an inter-corporate cricket league, a city marathon, or an arena spectacle, our team delivers sponsor visibility, athlete hospitality, and crowd safety."
    ],
    venues: [
      "Wankhede Stadium & Brabourne Stadium (CCI)",
      "DY Patil Stadium, Navi Mumbai",
      "MMRDA Grounds & Jio World Garden, BKC",
      "Mahalaxmi Racecourse",
      "Mumbai Football Arena, Andheri",
      "Marine Drive & BKC Marathon Corridors"
    ],
    deliverables: [
      "Opening & closing ceremony stage, pyro & AV",
      "Perimeter LED branding, dugouts & fan zones",
      "Corporate cricket, football & pickleball league ops",
      "Athlete accreditation, kits & medical/safety desks",
      "Live commentary PA & scoreboard integration",
      "Civic, traffic & stadium compliance"
    ],
    faqs: [
      {
        question: "Do you organize corporate sports leagues and tournaments in Mumbai?",
        answer:
          "Yes. We manage end-to-end corporate cricket, football, and multi-sport tournaments in Mumbai — including turf/stadium booking, branding, umpires, commentary, hospitality, and trophy ceremonies."
      }
    ]
  },
  {
    slug: "conference-dealer-meet-mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · Conferences & Dealer Meets",
    metaTitle: "Conference, Exhibition & Dealer Meet Organizer in Mumbai | Pan Eventz",
    metaDescription:
      "Expert conference, trade exhibition, and dealer meet organizer in Mumbai. Custom booths, keynote stages, breakout rooms, and delegate logistics at NESCO and Jio World.",
    h1: "Conferences & Dealer Meets in Mumbai",
    subtitle: "Exhibitions · Trade Shows · Channel Partner Meets",
    lede: "Multi-track conferences, exhibition pavilions, and national dealer meets in Mumbai built for high engagement, smooth check-ins, and brand authority.",
    bodyParagraphs: [
      "When hundreds of channel partners, distributors, or industry delegates fly into Mumbai, every hour counts. Pan Eventz manages hotel room blocks, airport transfers, QR badge check-ins, exhibition booths, and high-impact evening gala dinners.",
      "Our technical team engineers multi-room breakout AV, simultaneous translation, sponsor booths, and interactive product demo zones at NESCO and Jio World."
    ],
    venues: [
      "NESCO Bombay Exhibition Centre, Goregaon",
      "Jio World Convention Centre, BKC",
      "Sahara Star & JW Marriott Sahar (Airport)",
      "Renaissance / Westin Powai Lake",
      "CIDCO Exhibition Centre, Vashi",
      "The Lalit Mumbai, Andheri"
    ],
    deliverables: [
      "Exhibition pavilion & custom brand booth fabrication",
      "Plenary stage + multi-track breakout room AV",
      "Delegate registration, QR badges & hotel transfers",
      "Dealer reward ceremonies & gala dinner production",
      "Lead-capture kiosks & interactive product zones",
      "Complete show-calling & on-site hospitality"
    ],
    faqs: [
      {
        question: "Can Pan Eventz manage airport hotel stays and transfers for outstation dealers?",
        answer:
          "Yes. We handle end-to-end delegate travel desks, airport transfers, hotel rooming lists near BKC/Sahar/Powai, conference sessions, and evening entertainment."
      }
    ]
  }
];

export const OTHER_CITY_PAGES: CityLandingConfig[] = [
  {
    slug: "corporate-event-management-delhi-ncr",
    city: "Delhi NCR",
    serviceSlug: "corporate",
    cue: "Delhi NCR · Corporate",
    metaTitle: "Corporate Event Management Company in Delhi NCR | Pan Eventz",
    metaDescription:
      "Premier corporate event management company in Delhi NCR for summits, conferences, government & enterprise galas at Bharat Mandapam, Yashobhoomi, Aerocity, and Gurugram.",
    h1: "Corporate Event Management in Delhi NCR",
    subtitle: "New Delhi · Gurugram · Noida · Aerocity",
    lede: "Large-scale corporate summits, policy conclaves, dealer meets, and enterprise launches across Bharat Mandapam, Yashobhoomi, Aerocity, and DLF CyberCity.",
    bodyParagraphs: [
      "Pan Eventz produces flagship corporate conferences, diplomatic summits, and national dealer meets across New Delhi, Gurugram, and Noida. Our production crews coordinate seamlessly with Bharat Mandapam, Yashobhoomi, and Aerocity hospitality properties.",
      "From wide-format LED stage engineering and simultaneous interpretation to VIP security protocols and gala entertainment, we deliver zero-friction execution across the NCR."
    ],
    venues: [
      "Bharat Mandapam (Pragati Maidan), New Delhi",
      "Yashobhoomi (IICC), Dwarka",
      "JW Marriott & Pullman, Aerocity",
      "The Taj Palace & ITC Maurya, Chanakyapuri",
      "The Leela Ambience, Gurugram",
      "India Expo Mart, Greater Noida"
    ],
    deliverables: [
      "Turnkey plenary stage & exhibition fabrication",
      "Multi-track breakout AV & live broadcast",
      "VIP, CXO & diplomatic protocol hospitality",
      "Aerocity & Gurugram hotel room-block logistics",
      "Gala dinner entertainment & celebrity acts",
      "Complete show-calling and technical direction"
    ],
    faqs: [
      {
        question: "Does Pan Eventz produce conferences at Bharat Mandapam and Yashobhoomi?",
        answer:
          "Yes. We execute corporate summits, trade expos, and enterprise conferences at Bharat Mandapam, Yashobhoomi, Aerocity hotels, and Gurugram convention venues."
      },
      {
        question: "Do you handle full logistics for multi-city teams flying into Delhi NCR?",
        answer:
          "Yes, including Aerocity/Gurugram hotel blocks, airport transfers, QR badge registration, conference production, and evening galas."
      }
    ]
  },
  {
    slug: "corporate-event-management-bengaluru",
    city: "Bengaluru",
    serviceSlug: "corporate",
    cue: "Bengaluru · Tech & Corporate",
    metaTitle: "Corporate Event & Tech Launch Agency in Bengaluru | Pan Eventz",
    metaDescription:
      "Corporate event management and tech product launch agency in Bengaluru. Developer conferences, leadership summits, and annual galas at BIEC, Taj West End, and Ritz-Carlton.",
    h1: "Corporate Event Management in Bengaluru",
    subtitle: "Tech Summits · Developer Cons · Launches",
    lede: "High-precision tech conferences, developer summits, annual kickoffs, and leadership offsites across Bengaluru's premier business districts and convention centres.",
    bodyParagraphs: [
      "Bengaluru's technology and enterprise ecosystem demands sharp visual storytelling, rock-solid live streaming, and zero-latency AV. Pan Eventz produces developer conferences, SaaS summits, R&D showcases, and annual townhalls across the city.",
      "Whether hosting 5,000 attendees at BIEC or an executive board offsite at Taj West End, our technical directors handle staging, lighting, hybrid streaming, and hospitality."
    ],
    venues: [
      "Bangalore International Exhibition Centre (BIEC)",
      "Taj West End, Race Course Road",
      "The Ritz-Carlton, Residency Road",
      "ITC Gardenia & ITC Windsor",
      "Sheraton Grand Bengaluru Whitefield",
      "KTPO Trade Centre, Whitefield"
    ],
    deliverables: [
      "Keynote stage engineering & ultra-wide LEDs",
      "Hybrid live streaming & multi-track breakout AV",
      "Interactive product demo & developer zones",
      "Executive offsite & leadership hospitality",
      "Annual R&R nights, awards & live bands",
      "Turnkey fabrication & show direction"
    ],
    faqs: [
      {
        question: "What corporate events does Pan Eventz produce in Bengaluru?",
        answer:
          "We produce tech summits, developer conferences, product launches, sales kickoffs, and annual R&R award nights across Whitefield, CBD, and BIEC."
      }
    ]
  },
  {
    slug: "destination-wedding-planner-udaipur",
    city: "Udaipur",
    serviceSlug: "wedding",
    cue: "Udaipur · Royal Weddings",
    metaTitle: "Royal Destination Wedding Planner in Udaipur | Pan Eventz",
    metaDescription:
      "Luxury destination wedding planner in Udaipur for palatial weddings at Taj Lake Palace, Oberoi Udaivilas, City Palace, and Leela Palace. Bespoke decor, logistics & entertainment.",
    h1: "Destination Wedding Planner in Udaipur",
    subtitle: "Palace Weddings · Lake Pichola · Hospitality",
    lede: "Regal palace weddings, floating lakefront mandaps, folk-to-Bollywood sangeet nights, and seamless Udaipur guest hospitality.",
    bodyParagraphs: [
      "Udaipur's heritage palaces require sensitive architectural staging, strict boat and barge logistics, and deep familiarity with Mewar hospitality. Pan Eventz designs multi-day royal weddings across Taj Lake Palace, The Oberoi Udaivilas, The Leela Palace, and City Palace.",
      "From dabok airport welcomes and vintage car processions to concert-grade sangeet production and royal dining, our Mumbai and Rajasthan teams coordinate every detail."
    ],
    venues: [
      "Taj Lake Palace, Lake Pichola",
      "The Oberoi Udaivilas",
      "The Leela Palace Udaipur",
      "City Palace & Jagmandir Island Palace",
      "Raffles Udaipur, Udai Sagar Lake",
      "Chunda Palace & Taj Aravali Resort"
    ],
    deliverables: [
      "Palatial mandap & heritage-safe scenic decor",
      "Lake barge, boat & vintage baraat logistics",
      "Sangeet stage, sound, lighting & celebrity artists",
      "Dabok Airport transfers & 24/7 guest concierge",
      "Traditional folk troupes & curated royal dining",
      "Full timeline & vendor production management"
    ],
    faqs: [
      {
        question: "How does Pan Eventz manage logistics for island palace weddings in Udaipur?",
        answer:
          "Our production crew coordinates pre-scheduled boat/barge load-ins for decor and AV gear, heritage venue permissions, and staggered guest ferry schedules."
      }
    ]
  },
  {
    slug: "destination-wedding-planner-goa",
    city: "Goa",
    serviceSlug: "wedding",
    cue: "Goa · Beach Weddings",
    metaTitle: "Luxury Beach Destination Wedding Planner in Goa | Pan Eventz",
    metaDescription:
      "Luxury destination wedding planner in Goa for sunset beach mandaps, sundowner pool parties, and resort buyouts at Taj Fort Aguada, W Goa, ITC Grand Goa, and Alila Diwa.",
    h1: "Destination Wedding Planner in Goa",
    subtitle: "Sunset Mandaps · Resort Buyouts · Sundowners",
    lede: "Bespoke coastal mandaps, tropical-luxury sangeet stages, and effortless resort buyouts across North and South Goa.",
    bodyParagraphs: [
      "Goa weddings blend laid-back coastal charm with high-energy nightlife. Pan Eventz produces sunset beach pheras, poolside mehendi brunches, and concert-grade sangeet after-parties across Goa's finest luxury resorts.",
      "We manage weather-backup glasshouse pavilions, coastal wind-rated rigging, Mopa/Dabolim airport transfers, and local sound regulations."
    ],
    venues: [
      "Taj Fort Aguada & Taj Holiday Village, Sinquerim",
      "W Goa, Vagator",
      "ITC Grand Goa Resort & Spa, Arossim",
      "The St. Regis Goa Resort, Cavelossim",
      "Alila Diwa Goa, Majorda",
      "Grand Hyatt Goa, Bambolim"
    ],
    deliverables: [
      "Coastal wind-rated mandaps & weather-backup tents",
      "Sundowner pool party & beach stage production",
      "Live DJs, percussionists & headline entertainment",
      "Mopa & Dabolim airport fleet & resort check-ins",
      "Goa sound compliance & resort coordination",
      "Curated welcome hampers & guest concierge"
    ],
    faqs: [
      {
        question: "Do you provide weather-backup structures for Goa beach weddings?",
        answer:
          "Yes. We design clear-span glasshouse marquees and wind-rated coastal structures so celebrations stay seamless regardless of sea breeze or unexpected rain."
      }
    ]
  },
  {
    slug: "destination-wedding-planner-jaipur",
    city: "Jaipur",
    serviceSlug: "wedding",
    cue: "Jaipur · Heritage Weddings",
    metaTitle: "Royal Destination Wedding Planner in Jaipur | Pan Eventz",
    metaDescription:
      "Luxury destination wedding planner in Jaipur for fort & palace weddings at Rambagh Palace, Fairmont Jaipur, Jai Mahal Palace, and Samode.",
    h1: "Destination Wedding Planner in Jaipur",
    subtitle: "Forts · Palaces · Royal Baraats",
    lede: "Grand Rajputana palace weddings, illuminated fort courtyards, and seamless multi-day celebrations across Jaipur.",
    bodyParagraphs: [
      "Jaipur offers unmatched scale for royal baraats, courtyard mehendis, and grand reception galas. Pan Eventz produces luxury weddings at Rambagh Palace, Fairmont Jaipur, Jai Mahal Palace, and heritage forts across the Pink City.",
      "Our production directors blend traditional Rajasthani craft with contemporary architectural lighting and concert-grade sound."
    ],
    venues: [
      "Rambagh Palace, Jaipur",
      "Fairmont Jaipur, Kukas",
      "Jai Mahal Palace",
      "The Leela Palace Jaipur",
      "Samode Palace & Chomu Palace",
      "Raffles Jaipur"
    ],
    deliverables: [
      "Courtyard mandap & fort illumination design",
      "Royal baraat processions & folk ensembles",
      "Grand sangeet & reception stage production",
      "Guest rooming, airport & hospitality desks",
      "Curated culinary & bar experiences",
      "End-to-end vendor & timeline direction"
    ],
    faqs: [
      {
        question: "Which Jaipur palaces and resorts does Pan Eventz work with?",
        answer:
          "We plan and produce weddings at Rambagh Palace, Fairmont Jaipur, Jai Mahal Palace, The Leela Palace Jaipur, Raffles Jaipur, and heritage fort venues."
      }
    ]
  },
  {
    slug: "event-management-company-dubai-uae",
    city: "Dubai & UAE",
    serviceSlug: "corporate",
    cue: "Dubai & UAE · International",
    metaTitle: "Indian Event Management & Wedding Company in Dubai UAE | Pan Eventz",
    metaDescription:
      "Pan Eventz produces luxury Indian destination weddings, corporate summits, and live shows in Dubai & Abu Dhabi at Atlantis The Palm, Madinat Jumeirah, and Armani Hotel.",
    h1: "Event Management & Weddings in Dubai & UAE",
    subtitle: "Dubai · Abu Dhabi · Ras Al Khaimah",
    lede: "Cross-border Indian corporate summits, brand launches, and luxury destination weddings across Dubai, Abu Dhabi, and Ras Al Khaimah.",
    bodyParagraphs: [
      "For Indian enterprises hosting global dealer meets in Dubai or families celebrating a destination wedding in the UAE, Pan Eventz bridges Mumbai creative direction with vetted UAE technical and hospitality partners.",
      "From Atlantis The Palm and Madinat Jumeirah to Emirates Palace Abu Dhabi, we deliver full production, artist logistics, and white-glove guest care."
    ],
    venues: [
      "Atlantis The Palm & Atlantis The Royal, Dubai",
      "Madinat Jumeirah, Dubai",
      "Armani Hotel, Burj Khalifa",
      "Dubai World Trade Centre (DWTC)",
      "Emirates Palace Mandarin Oriental, Abu Dhabi",
      "Waldorf Astoria Ras Al Khaimah"
    ],
    deliverables: [
      "Cross-border creative direction from Mumbai",
      "Corporate summits, dealer meets & gala dinners",
      "Luxury Indian destination weddings in UAE",
      "Bollywood & international artist bookings",
      "DTCM / UAE venue compliance & local AV crews",
      "Airport VIP meet-and-greet & hotel concierge"
    ],
    faqs: [
      {
        question: "Can Pan Eventz manage both corporate offsites and Indian weddings in Dubai?",
        answer:
          "Yes. We handle everything from creative design in Mumbai to on-ground UAE production, artist visas/riders, and luxury hotel coordination."
      }
    ]
  }
];

export const ALL_CITY_PAGES: CityLandingConfig[] = [...MUMBAI_CITY_PAGES, ...OTHER_CITY_PAGES];

export function findMumbaiPage(slug: string) {
  return ALL_CITY_PAGES.find((p) => p.slug === slug);
}
