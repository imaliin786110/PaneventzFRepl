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
  },
  {
    slug: "sound-system-rental-mumbai",
    city: "Mumbai",
    serviceSlug: "live-entertainment",
    cue: "Mumbai · Sound & AV Rental (₹15,000 + Transport)",
    metaTitle: "Sound System Rental in Mumbai Starting ₹15,000 + Transport | Pro Mic & Mixer | Pan Eventz",
    metaDescription:
      "Professional sound system on rent in Mumbai starting from ₹15,000 + transportation, with wireless mics, digital mixer, powered PA speakers, and on-site audio engineer across Mumbai.",
    h1: "Sound System Rental in Mumbai (₹15,000 + Transport)",
    subtitle: "Pro Wireless Mics · Audio Mixer · On-Site Engineer",
    lede: "Crystal-clear PA sound systems on rent in Mumbai starting at ₹15,000 + transportation — complete with professional wireless microphones, multi-channel mixer, and a dedicated sound technician.",
    bodyParagraphs: [
      "Whether you are hosting a corporate townhall in BKC, a sangeet or mehendi in Juhu, a product launch in Lower Parel, or a private house party in South Mumbai, Pan Eventz provides reliable, distortion-free sound system rentals starting from ₹15,000 + transportation.",
      "Every ₹15,000+ package includes powered top speakers, a professional multi-channel audio mixer, dual wireless handheld/lapel microphones, cabling, and a trained Mumbai sound engineer from setup to wrap — with upgrades available up to arena line-array rigs. Transportation is billed separately based on your Mumbai venue location."
    ],
    venues: [
      "Corporate Offices & Townhalls in BKC & Lower Parel",
      "Banquets & Hotels in Bandra, Juhu & Andheri",
      "South Mumbai Clubs, Colaba & Nariman Point",
      "Private Bungalows, Penthouses & Alibaug Villas",
      "NESCO Goregaon & Powai Convention Halls",
      "Outdoor Lawns, Rooftops & Exhibitions across Mumbai"
    ],
    deliverables: [
      "Packages starting at ₹15,000 + transportation",
      "Professional wireless handheld & lapel microphones",
      "Multi-channel digital / analog audio mixer",
      "Powered PA speakers & optional deep subwoofers",
      "Dedicated on-site Mumbai sound engineer",
      "Scalable up to German line-array concert rigs"
    ],
    faqs: [
      {
        question: "What is included in the ₹15,000 + transportation sound system package in Mumbai?",
        answer:
          "Our ₹15,000 + transportation starter sound package includes 2 powered PA speakers on stands, a professional multi-channel mixer, 2 wireless microphones, all audio cabling, on-site setup, and a sound technician. Transportation is charged as per your Mumbai venue distance."
      },
      {
        question: "Can we add extra wireless mics, subwoofers, or DJ gear?",
        answer:
          "Yes. You can customize the setup with extra Shure/Sennheiser wireless mics, lapel/headset mics for speakers, heavy bass subwoofers, stage monitors, and Pioneer DJ consoles."
      },
      {
        question: "Which areas of Mumbai do you deliver sound systems to?",
        answer:
          "We deliver and operate across South Mumbai, Colaba, Worli, Lower Parel, Bandra, BKC, Juhu, Andheri, Goregaon, Powai, Thane, and Navi Mumbai."
      }
    ]
  },
  {
    slug: "stage-setup-fabrication-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · Stage & Fabrication",
    metaTitle: "Stage Setup, Truss & Custom Fabrication in Mumbai | Pan Eventz",
    metaDescription:
      "Custom 3D stage setup, aluminum box trussing, fashion ramps, corporate backdrops, and luxury wedding mandap fabrication in Mumbai across BKC, Goregaon, Bandra, and South Mumbai.",
    h1: "Stage Setup & Custom Fabrication in Mumbai",
    subtitle: "3D Stage Design · Aluminum Trussing · Ramps & Sets",
    lede: "In-house 3D stage design, precision carpentry, aluminum box trussing, and structural rigging built for Mumbai conferences, concerts, fashion shows, and weddings.",
    bodyParagraphs: [
      "Great events start with rock-solid staging. Pan Eventz's Mumbai fabrication workshop engineers custom wooden and steel platforms, curved LED stage facades, fashion runways, exhibition pavilions, and heavy-duty box truss roofs.",
      "Every stage build is load-tested, finished with clean masking and carpet/vinyl decking, and delivered with rapid overnight load-in across Jio World, NESCO, Taj properties, and outdoor Mumbai grounds."
    ],
    venues: [
      "Jio World Convention Centre & Garden, BKC",
      "NESCO Bombay Exhibition Centre, Goregaon",
      "MMRDA Grounds & NSCI Dome, Worli",
      "The Taj Mahal Palace, St. Regis & Taj Lands End",
      "JW Marriott Juhu, Sahara Star & Powai Resorts",
      "Outdoor Lawns, Turf Grounds & Film Studios"
    ],
    deliverables: [
      "3D CAD stage renders & structural elevation plans",
      "Custom CNC carpentry, acrylic & scenic fabrication",
      "Heavy-duty aluminum box trussing & goalposts",
      "Modular stage risers, ramps, catwalks & steps",
      "Clean stage masking, vinyl flooring & branding",
      "Structural stability certification & overnight load-in"
    ],
    faqs: [
      {
        question: "Do you build custom branded stages and LED backdrops in Mumbai?",
        answer:
          "Yes. Our Mumbai workshop fabricates custom 3D corporate stages, curved LED surrounds, product reveal plinths, and fashion runways tailored to your venue dimensions."
      },
      {
        question: "Can you supply stage setup and trussing on short notice in Mumbai?",
        answer:
          "Yes. For standard modular stages, risers, and aluminum trussing, we can deploy within 24 to 48 hours across Mumbai."
      }
    ]
  },
  {
    slug: "event-lighting-rental-mumbai",
    city: "Mumbai",
    serviceSlug: "live-entertainment",
    cue: "Mumbai · Intelligent Lighting",
    metaTitle: "Event, Stage & Concert Lighting Rental in Mumbai | Pan Eventz",
    metaDescription:
      "Professional event lighting rental in Mumbai: Sharpy beams, moving heads, wash/profile lights, architectural uplighting, DMX/timecoded concert rigs, and wedding lighting.",
    h1: "Event & Stage Lighting Rental in Mumbai",
    subtitle: "Moving Heads · Timecoded Shows · Architectural Glow",
    lede: "Touring-grade intelligent stage lighting, warm architectural uplighting, and GrandMA / DMX show programming for Mumbai concerts, weddings, launches, and galas.",
    bodyParagraphs: [
      "Lighting defines how a room feels in person and how it looks on camera. Pan Eventz supplies intelligent moving-head beams, LED washes, profile spots for keynote speakers, fairy-light canopies, and architectural facade uplighting across Mumbai.",
      "Our lighting directors program timecoded cues for concerts, sangeet performances, and product reveals so every beat and speech lands in the right light."
    ],
    venues: [
      "Concerts & Arenas: MMRDA, NSCI Dome & Jio World Garden",
      "Corporate Ballrooms: St. Regis, Taj & JW Marriott",
      "Wedding Lawns & Palaces across South Mumbai & Bandra",
      "Fashion Runways, Brand Launches & Studios",
      "Private Bungalows, Rooftops & Alibaug Villas",
      "Exhibitions & Trade Pavilions at NESCO Goregaon"
    ],
    deliverables: [
      "Sharpy beams, spot/wash moving heads & blinders",
      "Broadcast-friendly warm key lighting for speakers",
      "Architectural uplighting, pin-spots & fairy canopies",
      "DMX / timecoded lighting console & operator",
      "Haze, fog, cold-spark & CO2 atmospheric SFX",
      "Power distribution, cabling & silent DG coordination"
    ],
    faqs: [
      {
        question: "Do your Mumbai lighting rentals include a lighting designer and DMX operator?",
        answer:
          "Yes. Every stage or concert lighting package comes with rigging crew and an experienced DMX lighting operator to run live cues throughout your event."
      },
      {
        question: "Do you provide warm wedding and architectural lighting for private venues?",
        answer:
          "Yes. Alongside concert rigs, we design warm tungsten/amber pin-spotting, tree uplighting, and fairy-light canopies for weddings and private parties in Mumbai."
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
      "Turnkey technical event production house in Mumbai: P2/P3 LED walls, line-array sound, intelligent lighting, stage fabrication, show-calling, and live streaming.",
    h1: "Event Production Company in Mumbai",
    subtitle: "LED Walls · Line-Array Audio · Lighting · Show-Calling",
    lede: "Single-vendor technical production in Mumbai — uniting LED walls, pro sound, intelligent lighting, custom stage fabrication, and veteran show-callers under one roof.",
    bodyParagraphs: [
      "Coordinating separate vendors for stage, LED, sound, and lights creates delays and finger-pointing on show day. Pan Eventz operates as a unified Mumbai technical production house with 30+ years of live show discipline.",
      "From P2.6 fine-pitch LED walls and Watchout/Resolume media servers to line-array PA, DMX lighting, and multi-cam live streaming, one production director owns the entire technical stack."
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
      "Fine-pitch P2.6 / P3.9 indoor & outdoor LED walls",
      "Stage fabrication, trussing & rigging certification",
      "Line-array sound, wireless mics & digital mixing",
      "Intelligent concert & broadcast lighting rigs",
      "Show-calling, media server ops & teleprompters",
      "Silent DG power backup, permissions & safety"
    ],
    faqs: [
      {
        question: "What is the advantage of hiring Pan Eventz as a single production house in Mumbai?",
        answer:
          "One technical director oversees your stage, LED walls, sound, lighting, power, and show-calling — eliminating vendor gaps, saving load-in time, and guaranteeing show-day reliability."
      },
      {
        question: "Do you work with corporate agencies and wedding planners as a technical production partner?",
        answer:
          "Yes. In addition to direct clients, we partner with corporate teams, creative agencies, and wedding planners across Mumbai for turnkey stage, LED, sound, and lighting execution."
      }
    ]
  },
  {
    slug: "led-wall-rental-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · LED Walls & AV",
    metaTitle: "LED Wall & Video Screen Rental in Mumbai | P2.6 & P3.9 | Pan Eventz",
    metaDescription:
      "High-brightness P2.6 indoor and P3.9 outdoor LED wall rental in Mumbai with Novastar processors, curved LED setups, Watchout media servers, and on-site video technicians.",
    h1: "LED Wall & AV Screen Rental in Mumbai",
    subtitle: "P2.6 Indoor · P3.9 Outdoor · Curved & Wide-Format",
    lede: "Razor-sharp P2.6 indoor and IP65 outdoor LED video walls on rent in Mumbai, backed by Novastar processors, Watchout media servers, and live camera switching.",
    bodyParagraphs: [
      "From wide-screen corporate keynotes in BKC to curved concert backdrops at NSCI Dome and weatherproof outdoor screens at MMRDA Grounds, Pan Eventz supplies calibrated, flicker-free LED walls across Mumbai.",
      "Every LED wall rental includes structural truss/ground-stack support, Novastar/Brompton processing, seamless multi-input switching, and dedicated video engineers."
    ],
    venues: [
      "Jio World Convention Centre & NESCO Goregaon",
      "Taj Mahal Palace, St. Regis & JW Marriott Ballrooms",
      "MMRDA Grounds, Jio World Garden & NSCI Dome",
      "Outdoor Wedding Lawns & Sangeet Stages",
      "Trade Show Booths & Retail Brand Activations",
      "Auditoriums & College Festivals across Mumbai"
    ],
    deliverables: [
      "P2.6 fine-pitch indoor LED walls (camera-ready)",
      "P3.9 high-nit IP65 outdoor waterproof LED screens",
      "Curved, split-screen & custom scenic LED layouts",
      "Novastar processors, Watchout & Resolume servers",
      "Multi-camera IMAG live feed & HDMI/SDI switching",
      "Ground-stacking, truss rigging & on-site LED tech"
    ],
    faqs: [
      {
        question: "What LED wall pixel pitches do you offer on rent in Mumbai?",
        answer:
          "We supply P2.6 fine-pitch indoor LED walls for conferences, ballrooms, and exhibitions, and high-brightness P3.9 outdoor IP65 LED screens for concerts, lawns, and daytime events."
      }
    ]
  },
  {
    slug: "cultural-festival-event-organizer-mumbai",
    city: "Mumbai",
    serviceSlug: "awards-launches",
    cue: "Mumbai · Cultural & College Fests",
    metaTitle: "Cultural Event, College Fest & Community Gala Organizer in Mumbai | Pan Eventz",
    metaDescription:
      "Experienced cultural festival, college fest, Rotary/community gala, and heritage concert organizer in Mumbai — stage, sound, lighting, artist booking & crowd management.",
    h1: "Cultural Events & College Fests in Mumbai",
    subtitle: "Cultural Galas · College Fests · Community Shows",
    lede: "High-energy college festivals, cultural music & dance galas, and community celebrations across Mumbai with celebrity artist management and full stage production.",
    bodyParagraphs: [
      "Pan Eventz has decades of experience producing iconic Mumbai college festivals, Rotary & community galas, and cultural showcases — including celebrity appearances and multi-act live concerts.",
      "We handle stage, German line-array sound, intelligent lighting, artist riders, barricade safety, and sponsor branding so organizing committees can focus on their guests."
    ],
    venues: [
      "Mumbai University & Premier College Campuses",
      "Shanmukhananda Auditorium & NCPA",
      "MMRDA Grounds & Jio World Garden, BKC",
      "NSCI Dome, Worli & Rangsharda, Bandra",
      "Gymkhanas & Community Lawns across Mumbai",
      "Suburban Grounds in Andheri, Goregaon & Thane"
    ],
    deliverables: [
      "Concert stage, trussing, sound & intelligent lighting",
      "Celebrity, Bollywood & indie artist booking & riders",
      "Sponsor booths, branding gates & student zones",
      "Crowd barricading, security & backstage ops",
      "Multi-cam LED IMAG & live social highlights",
      "Civic, sound & campus safety compliance"
    ],
    faqs: [
      {
        question: "Does Pan Eventz produce college festivals and cultural nights in Mumbai?",
        answer:
          "Yes. We provide complete production — stage, sound, lighting, LED screens, and artist management — for Mumbai college fests, cultural galas, and community celebrations."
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
      "Editorial candid wedding photography, 4K cinematic wedding films, drone coverage, and pre-wedding shoots in Mumbai across Taj Mahal Palace, Taj Lands End, St. Regis & Alibaug — powered by Paneventz.in.",
    h1: "Wedding Photography & Videography in Mumbai",
    subtitle: "Candid Photography · 4K Wedding Films · Pre-Wedding",
    lede: "Timeless editorial wedding photography and cinema-grade 4K wedding films in Mumbai — explore our dedicated photography & film studio at Paneventz.in.",
    bodyParagraphs: [
      "Every sangeet, phera, and reception in Mumbai deserves storytelling that feels like cinema, not stock poses. Our dedicated wedding photography and film division — Paneventz.in — documents luxury weddings across The Taj Mahal Palace, Taj Lands End, The St. Regis, JW Marriott Juhu, and Alibaug coastal estates.",
      "From documentary candid coverage and multi-cam 4K wedding trailers to same-day sangeet edits, drone aerials, and archival Italian heirloom albums, our Mumbai crew works seamlessly alongside your wedding planners."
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
      "Dedicated private client gallery on Paneventz.in"
    ],
    faqs: [
      {
        question: "Where can I see Pan Eventz's full wedding photography & film portfolio?",
        answer:
          "Visit our dedicated wedding photography and cinema studio at https://paneventz.in/wedding-photographer-mumbai and https://paneventz.in/galleries to view full wedding stories, 4K films, and packages."
      },
      {
        question: "Can we book both wedding planning on PanEventz.com and photography/films on Paneventz.in together?",
        answer:
          "Yes! Both divisions operate under Pan Eventz in Mumbai, so booking planning + photography/videography together gives you one unified production timeline and lighting-friendly stage design."
      }
    ]
  },
  {
    slug: "dj-sound-lighting-package-mumbai",
    city: "Mumbai",
    serviceSlug: "live-entertainment",
    cue: "Mumbai · DJ, Sound & Party Lights",
    metaTitle: "DJ, Sound System & Party Lighting Package in Mumbai | Pan Eventz",
    metaDescription:
      "Complete DJ, sound system, and party lighting packages in Mumbai for sangeets, cocktail nights, corporate after-parties, and private celebrations across South Mumbai, Bandra, Juhu & Powai.",
    h1: "DJ, Sound & Lighting Packages in Mumbai",
    subtitle: "Pro DJs · Pioneer Consoles · Club Lighting",
    lede: "Turnkey DJ, sound system, and dance-floor lighting packages in Mumbai — calibrated for sangeet nights, cocktail receptions, corporate mixers, and private parties.",
    bodyParagraphs: [
      "Whether you want a Bollywood/commercial club DJ for a Juhu sangeet or a chill deep-house sunset set in South Mumbai or Alibaug, Pan Eventz bundles Pioneer DJ consoles, punchy sub-bass PA systems, and moving-head dance-floor lighting.",
      "Sound-only setups start at ₹15,000 + transportation, with custom DJ + subwoofer + lighting + cold-spark SFX bundles tailored to your guest count and Mumbai venue acoustics."
    ],
    venues: [
      "Banquets & Ballrooms in Bandra, Juhu & Andheri",
      "South Mumbai Clubs, Colaba & Nariman Point",
      "Corporate After-Parties in BKC & Lower Parel",
      "Powai Lakeside Resorts & Rooftops",
      "Private Bungalows, Penthouses & Alibaug Villas",
      "College Nights & Gymkhana Lawns"
    ],
    deliverables: [
      "Experienced Mumbai Bollywood, EDM & house DJs",
      "Pioneer CDJ / controller console & pro audio mixer",
      "Powered tops, deep subwoofers & wireless mics",
      "Moving-head beams, LED pars, haze & cold sparks",
      "On-site sound & lighting technicians",
      "Decibel-compliant setup for Mumbai hotels & lawns"
    ],
    faqs: [
      {
        question: "Do you provide both the DJ and the sound + lighting equipment in Mumbai?",
        answer:
          "Yes. We provide complete DJ + sound + dance-floor lighting packages across Mumbai, or equipment-only sound rentals starting from ₹15,000 + transportation."
      }
    ]
  },
  {
    slug: "truss-rigging-pandal-setup-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · German Hangers & Trussing",
    metaTitle: "German Hanger, Waterproof Pandal & Truss Setup in Mumbai | Pan Eventz",
    metaDescription:
      "Heavy-duty aluminum box trussing, monsoon-proof German hangers, clear-span glasshouse tents, and outdoor pandal structures on rent in Mumbai for weddings, expos & concerts.",
    h1: "German Hanger, Pandal & Truss Setup in Mumbai",
    subtitle: "Clear-Span Hangers · Glasshouses · Box Trussing",
    lede: "Monsoon-proof German hangers, luxury clear-span glasshouse structures, and certified aluminum box trussing engineered for outdoor Mumbai grounds.",
    bodyParagraphs: [
      "Mumbai's coastal winds and monsoon showers require engineered outdoor structures. Pan Eventz supplies clear-span German hangers, transparent AC glasshouse domes, wooden deck flooring, and heavy-duty aluminum box truss roofs.",
      "From multi-acre corporate expos at MMRDA and NESCO lawns to sea-facing wedding pavilions in Bandra, Juhu, and Alibaug, every structure is wind-rated and safety-certified."
    ],
    venues: [
      "MMRDA Grounds & Jio World Garden, BKC",
      "Mahalaxmi Racecourse & Turf Club Lawns",
      "NESCO & Suburban Exhibition Grounds",
      "Sea-Facing Wedding Lawns in Juhu & Bandra",
      "Alibaug Coastal Estates & Farmhouses",
      "Navi Mumbai & Thane Open Grounds"
    ],
    deliverables: [
      "Clear-span German hangers & waterproof pagodas",
      "AC glasshouse wedding pavilions & wooden flooring",
      "Heavy-duty aluminum box trussing & stage roofs",
      "Industrial tower ACs, silent DGs & carpet finish",
      "Wind-load ballasting & structural stability certs",
      "Rapid multi-crew erection & dismantling"
    ],
    faqs: [
      {
        question: "Are your German hangers and glasshouses suitable for Mumbai monsoon events?",
        answer:
          "Yes. Our clear-span German hangers and glasshouse structures feature waterproof PVC/glass roofing, raised wooden decking, and heavy ballasting built for Mumbai weather."
      }
    ]
  },
  {
    slug: "live-streaming-broadcast-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · Live Streaming & Broadcast",
    metaTitle: "Multi-Cam Live Streaming & Event Broadcast Production in Mumbai | Pan Eventz",
    metaDescription:
      "Professional multi-camera 4K live streaming, Zoom/Teams/YouTube webinar production, and hybrid corporate townhall broadcast services in Mumbai.",
    h1: "Multi-Cam Live Streaming & Broadcast in Mumbai",
    subtitle: "4K Multi-Cam · Hybrid Townhalls · Live Switching",
    lede: "Broadcast-grade multi-camera live streaming for Mumbai corporate townhalls, AGM meetings, product launches, and global wedding streams.",
    bodyParagraphs: [
      "When national teams, investors, or overseas family members cannot attend in person, your live stream must look like a television broadcast. Pan Eventz deploys 4K cinema cameras, SDI/ATEM vision mixers, lower-thirds graphics, and redundant bonded-internet encoders across Mumbai.",
      "We integrate seamlessly with Zoom Events, Microsoft Teams, YouTube Live, LinkedIn Live, and custom enterprise portals."
    ],
    venues: [
      "Corporate Boardrooms & Townhalls in BKC & Worli",
      "Jio World Convention Centre & NESCO, Goregaon",
      "The Taj Mahal Palace, St. Regis & Four Seasons",
      "Medical, FinTech & Investor Summits across Mumbai",
      "Wedding Mandaps in South Mumbai, Juhu & Alibaug",
      "Studios & Hybrid Launch Stages in Andheri"
    ],
    deliverables: [
      "3-to-8 camera 4K/HD broadcast & gimbal setup",
      "ATEM / vMix live switching & lower-third titles",
      "Clean direct-from-mixer broadcast audio feed",
      "Dual-ISP / bonded 5G redundant stream encoders",
      "Zoom, Teams, YouTube & LinkedIn Live integration",
      "Instant full-HD recording & highlight cutdowns"
    ],
    faqs: [
      {
        question: "How do you prevent internet dropouts during live corporate streams in Mumbai?",
        answer:
          "We run dual-SIM/5G bonded encoders alongside venue fiber LAN, plus local ISO recording on every camera as a zero-loss backup."
      }
    ]
  },
  {
    slug: "fashion-show-production-mumbai",
    city: "Mumbai",
    serviceSlug: "awards-launches",
    cue: "Mumbai · Fashion & Runway",
    metaTitle: "Fashion Show & Runway Production Company in Mumbai | Pan Eventz",
    metaDescription:
      "Turnkey fashion show production in Mumbai: glossy runway ramps, CRI-95 photography lighting, backstage quick-change bays, front-row seating & sound design.",
    h1: "Fashion Show & Runway Production in Mumbai",
    subtitle: "Runways · Couture Showcases · Designer Launches",
    lede: "Mirror-finish fashion runways, high-CRI camera-true lighting, and tightly choreographed backstage ops for Mumbai designer showcases and brand weeks.",
    bodyParagraphs: [
      "Mumbai is India's fashion capital, and runway shows leave zero margin for uneven lighting or shaky ramps. Pan Eventz engineers seamless gloss/acrylic catwalks, pit-camera risers, CRI-95+ front/back wash lighting, and organized backstage dressing bays.",
      "Our show-callers synchronize soundtrack cues, LED lookbook visuals, and walk pacing for couture designers, jewellery houses, and retail brands."
    ],
    venues: [
      "Jio World Convention Centre & Garden, BKC",
      "The St. Regis Mumbai & Four Seasons, Worli",
      "The Taj Mahal Palace, Colaba",
      "Famous Studios & Mehboob Studio, Bandra",
      "Ballard Estate Heritage Courtyards",
      "High-Street Flagship Stores & Luxury Malls"
    ],
    deliverables: [
      "Custom gloss, LED-edged & acrylic runway ramps",
      "High-CRI broadcast & press photography lighting",
      "Backstage quick-change racks, mirrors & steaming",
      "Media camera riser, step-and-repeat & front row",
      "Custom runway soundtrack & live show-calling",
      "VIP, celebrity & fashion press hospitality"
    ],
    faqs: [
      {
        question: "Do you build custom runway ramps and backstage setups for Mumbai fashion shows?",
        answer:
          "Yes. We fabricate custom-height gloss/matte runways, photographer risers, backstage garment bays, and high-CRI lighting grids across Mumbai."
      }
    ]
  },
  {
    slug: "annual-day-corporate-gala-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · Annual Days & Townhalls",
    metaTitle: "Corporate Annual Day, Townhall & Employee Gala Organizer in Mumbai | Pan Eventz",
    metaDescription:
      "End-to-end corporate annual day, R&R award night, townhall, and employee gala planner in Mumbai — stage, AV, team engagement, emcees, and live entertainment.",
    h1: "Corporate Annual Days & Employee Galas in Mumbai",
    subtitle: "Townhalls · R&R Nights · Team Celebrations",
    lede: "Memorable corporate annual days, leadership townhalls, and R&R gala nights in Mumbai — uniting crisp stage AV, engaging emcees, and high-energy entertainment.",
    bodyParagraphs: [
      "From 200-person office offsites in Lower Parel to 4,000-employee annual celebrations at NESCO or Jio World, Pan Eventz turns corporate annual days into culture-defining nights.",
      "We manage theme concepting, employee performance rehearsals, R&R trophy moments, live bands or DJs, photo booths, and end-to-end hospitality."
    ],
    venues: [
      "NESCO Bombay Exhibition Centre, Goregaon",
      "Jio World Convention Centre, BKC",
      "The Westin Powai Lake & Renaissance",
      "JW Marriott Sahar & Sahara Star",
      "The St. Regis, Taj Lands End & ITC Maratha",
      "Corporate Campuses in BKC, Lower Parel & Airoli"
    ],
    deliverables: [
      "Theme design, 3D stage & wide LED backdrop",
      "R&R award show-calling & script direction",
      "Emcees, live bands, stand-up & DJ acts",
      "Interactive photo booths & engagement zones",
      "Employee registration, hampers & hospitality",
      "Complete sound, lighting & multi-cam capture"
    ],
    faqs: [
      {
        question: "Can Pan Eventz manage entertainment, emcees, and AV together for a Mumbai Annual Day?",
        answer:
          "Yes. We provide a turnkey Annual Day package covering stage, LED wall, sound, lighting, emcee/artist booking, and complete show direction."
      }
    ]
  },
  {
    slug: "exhibition-stall-design-mumbai",
    city: "Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · Exhibition Booths",
    metaTitle: "Exhibition Stall Design & Trade Show Booth Fabricator in Mumbai | Pan Eventz",
    metaDescription:
      "Custom 3D exhibition stall design, modular trade show booth fabrication, LED kiosks, and pavilion setup at NESCO Goregaon, Jio World BKC, and CIDCO Vashi, Mumbai.",
    h1: "Exhibition Stall Design & Fabrication in Mumbai",
    subtitle: "NESCO Goregaon · Jio World BKC · Trade Expos",
    lede: "Stand-out custom exhibition stalls, double-decker brand pavilions, and interactive demo booths fabricated in Mumbai for NESCO, Jio World, and B2B expos.",
    bodyParagraphs: [
      "At crowded Mumbai trade shows, your booth has three seconds to stop footfall. Pan Eventz's 3D designers and Mumbai carpentry/metal workshop build custom island stalls, double-decker pavilions, backlit tension-fabric walls, and integrated LED touchpoints.",
      "We handle NESCO/Jio World exhibitor guidelines, power & rigging approvals, overnight installation, and post-expo dismantling."
    ],
    venues: [
      "NESCO Bombay Exhibition Centre, Goregaon",
      "Jio World Convention Centre, BKC",
      "CIDCO Exhibition Centre, Vashi (Navi Mumbai)",
      "World Trade Centre, Cuffe Parade",
      "Sahara Star & Hotel Convention Expos",
      "B2B Trade Fairs across Mumbai Metro"
    ],
    deliverables: [
      "3D booth concept renders & structural drawings",
      "Custom wood, metal, acrylic & backlit fabrication",
      "Integrated P2.6 LED screens & product plinths",
      "VIP meeting lounges, storage & reception counters",
      "NESCO / Jio World exhibitor guideline compliance",
      "On-site setup, electricals & post-show dismantle"
    ],
    faqs: [
      {
        question: "Do you handle both 3D stall design and on-site fabrication at NESCO Goregaon?",
        answer:
          "Yes. Our Mumbai team designs the 3D booth, fabricates it in-house, handles NESCO/Jio World approvals, and installs it before exhibitor possession."
      }
    ]
  }
];

export const MUMBAI_LOCATION_PAGES: CityLandingConfig[] = [
  {
    slug: "event-management-bkc-mumbai",
    city: "BKC, Mumbai",
    serviceSlug: "corporate",
    cue: "Mumbai · BKC Hub",
    metaTitle: "Event Management Company in BKC Mumbai | Pan Eventz",
    metaDescription:
      "Turnkey event management & production in BKC (Bandra Kurla Complex), Mumbai — Jio World Convention Centre, Jio World Garden, MMRDA Grounds, Trident & Sofitel BKC.",
    h1: "Event Management in BKC, Mumbai",
    subtitle: "Jio World · MMRDA Grounds · Sofitel & Trident",
    lede: "Minutes from our Mumbai production hub — rapid load-ins, 3D stage engineering, and enterprise hospitality across Bandra Kurla Complex.",
    bodyParagraphs: [
      "Bandra Kurla Complex (BKC) is Mumbai's premier corporate, concert, and luxury launch corridor. Pan Eventz produces shareholder summits, automotive reveals, and arena concerts at Jio World Convention Centre, Jio World Garden, MMRDA Grounds, Trident BKC, and Sofitel.",
      "Because our fabrication and AV teams know BKC's loading bays, rigging limits, and traffic windows inside out, your show runs on schedule with zero venue friction."
    ],
    venues: [
      "Jio World Convention Centre, BKC",
      "Jio World Garden & Jio World Drive",
      "MMRDA Grounds, BKC",
      "Trident Bandra Kurla",
      "Sofitel Mumbai BKC",
      "MCA Recreation Centre, BKC"
    ],
    deliverables: [
      "Jio World & MMRDA compliant stage rigging",
      "Wide-format LED walls & broadcast AV",
      "Corporate delegate check-in & VIP lounges",
      "Arena concert sound, lighting & SFX",
      "Brand launch kinetic reveals & press bays",
      "Dedicated BKC traffic, fire & BMC clearances"
    ],
    faqs: [
      {
        question: "Does Pan Eventz produce events at Jio World Convention Centre and MMRDA Grounds?",
        answer:
          "Yes. We regularly handle corporate summits, brand launches, award shows, and live concerts across Jio World Convention Centre, Jio World Garden, and MMRDA Grounds in BKC."
      }
    ]
  },
  {
    slug: "event-planner-south-mumbai",
    city: "South Mumbai",
    serviceSlug: "wedding",
    cue: "South Mumbai · Heritage & Luxury",
    metaTitle: "Luxury Event & Wedding Planner in South Mumbai | Pan Eventz",
    metaDescription:
      "Premier luxury event & wedding planner in South Mumbai (Colaba, Nariman Point, Cuffe Parade, Ballard Estate) — Taj Mahal Palace, Oberoi, Trident, and NCPA.",
    h1: "Event & Wedding Planner in South Mumbai",
    subtitle: "Colaba · Nariman Point · Cuffe Parade · Ballard Estate",
    lede: "Heritage-sensitive ballroom decor, CXO summits, and discreet private galas across South Mumbai's most iconic landmarks.",
    bodyParagraphs: [
      "Producing in South Mumbai demands respect for heritage architecture, white-glove hospitality, and quiet night-time load-ins. Pan Eventz executes royal weddings, diplomatic dinners, and board-level summits across Colaba, Nariman Point, Cuffe Parade, and Ballard Estate.",
      "From The Taj Mahal Palace Ballroom and The Oberoi to heritage clubs and private Malabar Hill residences, every detail is tailored to South Mumbai's standards."
    ],
    venues: [
      "The Taj Mahal Palace, Colaba",
      "The Oberoi & Trident, Nariman Point",
      "Taj President (President, Mumbai), Cuffe Parade",
      "NCPA (National Centre for the Performing Arts)",
      "Royal Bombay Yacht Club & CCI",
      "Private Residences in Malabar Hill & Altamount Road"
    ],
    deliverables: [
      "Heritage-safe floral & architectural mandaps",
      "CXO roundtables, galas & diplomatic dinners",
      "Discreet private residence & yacht soirees",
      "Acoustic live music & chamber ensembles",
      "Valet, VIP security & guest concierge",
      "White-glove venue & club coordination"
    ],
    faqs: [
      {
        question: "Can Pan Eventz manage heritage venues and private residences in South Mumbai?",
        answer:
          "Yes. We specialize in heritage-safe rigging, quiet overnight setups, and discreet hospitality at Taj Colaba, Nariman Point hotels, clubs, and private Malabar Hill homes."
      }
    ]
  },
  {
    slug: "event-planner-bandra-worli-mumbai",
    city: "Bandra & Worli",
    serviceSlug: "awards-launches",
    cue: "Mumbai · Bandra, Worli & Lower Parel",
    metaTitle: "Event & Wedding Production in Bandra, Worli & Lower Parel | Pan Eventz",
    metaDescription:
      "Full-service event production in Bandra, Worli & Lower Parel — Taj Lands End, Four Seasons Worli, The St. Regis Mumbai, NSCI Dome, and Mahalaxmi Racecourse.",
    h1: "Event Production in Bandra, Worli & Lower Parel",
    subtitle: "Taj Lands End · St. Regis · Four Seasons · NSCI Dome",
    lede: "Sea-facing weddings, red-carpet award nights, brand launches, and dome concerts across Mumbai's central luxury belt.",
    bodyParagraphs: [
      "Bandra, Worli, and Lower Parel form Mumbai's epicenter for luxury hospitality, media launches, and grand celebrations. Pan Eventz produces events across Taj Lands End, The St. Regis Mumbai, Four Seasons Worli, NSCI Dome, and Mahalaxmi Racecourse.",
      "Whether it is a 2,000-guest sangeet by the Sea Link or a televised award ceremony at St. Regis, our production house handles scenic build, lighting, sound, and show direction."
    ],
    venues: [
      "Taj Lands End, Bandra West",
      "The St. Regis Mumbai, Lower Parel",
      "Four Seasons Hotel, Worli",
      "NSCI Dome (SVP Stadium), Worli",
      "Mahalaxmi Racecourse & Turf Club",
      "Mehboob Studio & Famous Studios"
    ],
    deliverables: [
      "Sea-facing wedding mandaps & sangeet stages",
      "Red-carpet award shows & media launches",
      "Dome concerts & arena lighting rigs",
      "Studio experiential sets & brand activations",
      "Celebrity & VIP hospitality management",
      "End-to-end show-calling & AV direction"
    ],
    faqs: [
      {
        question: "Do you handle both weddings at Taj Lands End/St. Regis and large shows at NSCI Dome?",
        answer:
          "Yes. We produce luxury weddings at Taj Lands End, St. Regis, and Four Seasons as well as large-scale concerts and award nights at NSCI Dome and Mahalaxmi Racecourse."
      }
    ]
  },
  {
    slug: "event-planner-juhu-andheri-mumbai",
    city: "Juhu & Andheri",
    serviceSlug: "live-entertainment",
    cue: "Mumbai · Juhu, Andheri & Airport",
    metaTitle: "Event Planner in Juhu & Andheri Mumbai | Pan Eventz",
    metaDescription:
      "Top event & wedding planner in Juhu and Andheri, Mumbai — JW Marriott Juhu, Novotel, Sahara Star, The Lalit Sahar, and studio film-city productions.",
    h1: "Event & Wedding Planner in Juhu & Andheri",
    subtitle: "JW Marriott Juhu · Sahara Star · Airport Hotels",
    lede: "Beachfront weddings, celebrity sangeets, airport dealer conferences, and studio productions across Juhu, Andheri, and Sahar.",
    bodyParagraphs: [
      "Juhu and Andheri combine beachfront luxury hotels with Mumbai's airport hospitality corridor and film studios. Pan Eventz produces sea-facing weddings at JW Marriott Juhu and Novotel, grand dealer meets at Sahara Star and JW Marriott Sahar, and live shows across Andheri.",
      "Our proximity to Western Suburbs production houses ensures fast turnaround, competitive logistics, and round-the-clock on-site support."
    ],
    venues: [
      "JW Marriott Mumbai Juhu",
      "Hotel Sahara Star, Vile Parle / Airport",
      "JW Marriott Mumbai Sahar",
      "Novotel Mumbai Juhu Beach",
      "The Lalit Mumbai, Andheri East",
      "Mumbai Football Arena & Andheri Sports Complex"
    ],
    deliverables: [
      "Beachfront wedding decor & sangeet production",
      "Airport-convenient corporate & dealer conferences",
      "Film-studio brand shoots & live showcases",
      "Sports leagues & celebrity charity matches",
      "Delegate airport transfers & rooming desks",
      "Concert-grade sound, lighting & LED walls"
    ],
    faqs: [
      {
        question: "Why host a corporate conference or wedding in Juhu & Sahar?",
        answer:
          "Juhu and Sahar offer beachfront resorts and immediate airport access for outstation guests. Pan Eventz manages airport pickups, hotel check-ins, and full event production."
      }
    ]
  },
  {
    slug: "event-management-goregaon-powai-mumbai",
    city: "Goregaon & Powai",
    serviceSlug: "corporate",
    cue: "Mumbai · Goregaon, Malad & Powai",
    metaTitle: "Exhibition, Conference & Event Management in Goregaon & Powai | Pan Eventz",
    metaDescription:
      "Corporate event, trade exhibition, and conference organizer in Goregaon & Powai, Mumbai — NESCO Bombay Exhibition Centre, The Westin Powai Lake, and Film City.",
    h1: "Exhibitions & Events in Goregaon & Powai",
    subtitle: "NESCO Exhibition Centre · Powai Lake · Film City",
    lede: "Large-scale trade expos, corporate offsites, lakeside weddings, and studio productions across Goregaon, Malad, and Powai.",
    bodyParagraphs: [
      "Goregaon's NESCO Bombay Exhibition Centre and Powai's lakeside convention resorts anchor Mumbai's largest B2B trade shows, corporate townhalls, and suburban weddings. Pan Eventz delivers custom exhibition pavilions, plenary stages, and lakeside celebrations.",
      "From multi-hall expos at NESCO to leadership retreats at The Westin Mumbai Powai Lake, we manage fabrication, AV, registration, and hospitality."
    ],
    venues: [
      "NESCO Bombay Exhibition Centre, Goregaon East",
      "The Westin Mumbai Powai Lake",
      "Lakeside Chalet / Marriott Executive Apartments, Powai",
      "The Westin Mumbai Garden City, Goregaon",
      "Dadasaheb Phalke Chitranagari (Film City), Goregaon",
      "Oberoi Mall & Mindspace Corporate Zones"
    ],
    deliverables: [
      "NESCO exhibition booths & pavilion fabrication",
      "Multi-thousand delegate conference & townhall AV",
      "Powai lakeside corporate offsites & weddings",
      "Film City large-format stage & shoot production",
      "QR registration, lead capture & expo ops",
      "Complete logistics, power & safety compliance"
    ],
    faqs: [
      {
        question: "Does Pan Eventz build custom exhibition stalls and stages at NESCO Goregaon?",
        answer:
          "Yes. We design and fabricate custom exhibition pavilions, plenary conference stages, LED backdrops, and registration zones at NESCO Bombay Exhibition Centre."
      }
    ]
  },
  {
    slug: "event-planner-alibaug-navi-mumbai",
    city: "Alibaug & Navi Mumbai",
    serviceSlug: "wedding",
    cue: "Mumbai Metro · Alibaug & Navi Mumbai",
    metaTitle: "Alibaug Villa Wedding & Navi Mumbai Event Planner | Pan Eventz",
    metaDescription:
      "Luxury private villa wedding planner in Alibaug and large-scale corporate/stadium event management in Navi Mumbai (DY Patil Stadium, CIDCO Vashi, Radisson Blu Alibaug).",
    h1: "Alibaug Weddings & Navi Mumbai Events",
    subtitle: "Alibaug Private Villas · DY Patil Stadium · Vashi",
    lede: "Speedboat-access coastal villa weddings in Alibaug and stadium-scale concerts, sports leagues, and expos in Navi Mumbai.",
    bodyParagraphs: [
      "Just across the harbour via Ro-Ro ferry or speedboat from South Mumbai, Alibaug has become Mumbai's favorite weekend destination for intimate luxury weddings and milestone parties. Meanwhile, Navi Mumbai's DY Patil Stadium and Vashi convention centres host mega concerts and corporate expos.",
      "Pan Eventz bridges Mumbai logistics with Alibaug and Navi Mumbai venues — managing ferry/jetty guest transfers, villa power & weather structures, and stadium-scale production."
    ],
    venues: [
      "Private Luxury Villas in Alibaug & Mandwa",
      "Radisson Blu Resort & Spa, Alibaug",
      "DY Patil Stadium, Nerul (Navi Mumbai)",
      "CIDCO Exhibition & Convention Centre, Vashi",
      "Four Points by Sheraton & Marriott, Navi Mumbai",
      "Kharghar & Panvel Destination Resorts"
    ],
    deliverables: [
      "Alibaug villa decor, glasshouses & power backup",
      "Gateway–Mandwa speedboat & Ro-Ro guest logistics",
      "DY Patil stadium concert & sports production",
      "Navi Mumbai corporate expos & dealer meets",
      "Sundowner pool parties & acoustic live acts",
      "End-to-end hospitality & local permissions"
    ],
    faqs: [
      {
        question: "How does Pan Eventz handle guest transport and setup for Alibaug villa weddings?",
        answer:
          "We coordinate Mandwa jetty speedboats, Ro-Ro vehicle ferries for decor/AV trucks, villa generator backups, and on-site hospitality teams from Mumbai."
      }
    ]
  },
  {
    slug: "event-planner-thane-central-mumbai",
    city: "Thane & Central Suburbs",
    serviceSlug: "wedding",
    cue: "Mumbai Metro · Thane, Mulund & Ghatkopar",
    metaTitle: "Event & Wedding Planner in Thane, Mulund & Ghatkopar | Pan Eventz",
    metaDescription:
      "Full-service event management, corporate gala, and luxury wedding planner in Thane, Mulund, Powai & Ghatkopar — lawns, convention halls, sound, stage & decor.",
    h1: "Event & Wedding Planner in Thane & Central Suburbs",
    subtitle: "Thane · Mulund · Ghatkopar · Powai",
    lede: "Grand lawn weddings, corporate dealer meets, and live shows across Thane, Mulund, Vikhroli, and Ghatkopar.",
    bodyParagraphs: [
      "Thane and Mumbai's Central Suburbs feature expansive wedding lawns, corporate IT parks, and upscale convention banquets. Pan Eventz brings South Mumbai/BKC production standards directly to Thane, Mulund, and Ghatkopar.",
      "From glasshouse wedding mandaps and sangeet concerts to corporate townhalls in Vikhroli and Thane West, our crews deliver turnkey execution."
    ],
    venues: [
      "Upvan & Yeoor Hills Luxury Lawns, Thane",
      "Viviana & Korum Banquet / Convention Spaces",
      "Fortune Park Lake City & Planet Hollywood, Thane",
      "Vikhroli & Powai Corporate Campuses",
      "Mulund & Ghatkopar Grand Wedding Lawns",
      "Kalidas & Gadkari Rangayatan Auditoriums"
    ],
    deliverables: [
      "Grand lawn mandaps, glasshouses & decor",
      "Corporate townhalls, dealer meets & R&R nights",
      "Sound systems (₹15,000+), LED walls & lighting",
      "Live bands, DJs & celebrity sangeet acts",
      "Guest hospitality, valet & permissions",
      "Complete stage & AV production"
    ],
    faqs: [
      {
        question: "Does Pan Eventz cover weddings and corporate events in Thane and Mulund?",
        answer:
          "Yes. Our Mumbai production crews regularly execute lawn weddings, corporate annual days, and AV rentals across Thane, Mulund, Vikhroli, and Ghatkopar."
      }
    ]
  },
  {
    slug: "event-planner-chembur-dadar-matunga-mumbai",
    city: "Dadar, Matunga & Chembur",
    serviceSlug: "wedding",
    cue: "Mumbai · Dadar, Matunga, Sion & Chembur",
    metaTitle: "Event & Wedding Planner in Dadar, Matunga & Chembur Mumbai | Pan Eventz",
    metaDescription:
      "Trusted event management, cultural gala, and wedding planner in Dadar, Matunga, Sion & Chembur, Mumbai — Shanmukhananda, Acres Club, Chembur Gymkhana & Shivaji Park.",
    h1: "Event & Wedding Planner in Dadar, Matunga & Chembur",
    subtitle: "Dadar · Matunga · Sion · Chembur",
    lede: "Cultural concerts, gymkhana weddings, community galas, and corporate milestones across Central Mumbai and the Harbour belt.",
    bodyParagraphs: [
      "Dadar, Matunga, Sion, and Chembur blend iconic cultural auditoriums with heritage gymkhanas and private clubs. Pan Eventz produces traditional and contemporary weddings, corporate milestones, and live concerts across this central corridor.",
      "From Shanmukhananda Auditorium shows to Chembur Gymkhana and Acres Club celebrations, our team handles decor, sound, lighting, and hospitality."
    ],
    venues: [
      "Shanmukhananda Hall, Sion / King's Circle",
      "The Acres Club & Chembur Gymkhana",
      "Dadar Club & Shivaji Park Heritage Venues",
      "Matunga & Wadala Banquet Lawns",
      "Club Emerald, Chembur",
      "BKC-Adjacent Corporate & Banquet Spaces"
    ],
    deliverables: [
      "Gymkhana & auditorium stage, sound & lighting",
      "Traditional & contemporary wedding mandaps",
      "Cultural concerts, Rotary & community galas",
      "Corporate milestones & private anniversaries",
      "Pro wireless mics, mixer & LED screen rentals",
      "End-to-end event coordination"
    ],
    faqs: [
      {
        question: "Do you produce events at Shanmukhananda Hall, Acres Club, and Chembur Gymkhana?",
        answer:
          "Yes. We regularly manage stage, sound, lighting, decor, and live show production across Dadar, Matunga, Sion, and Chembur venues."
      }
    ]
  }
];

export const ALL_CITY_PAGES: CityLandingConfig[] = [...MUMBAI_CITY_PAGES, ...MUMBAI_LOCATION_PAGES];

export function findMumbaiPage(slug: string) {
  return ALL_CITY_PAGES.find((p) => p.slug === slug);
}
