import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight, Play, Pause, Sparkles, Award, ShieldCheck, Trophy } from 'lucide-react';
import { Link } from 'wouter';
import { eventPhotos } from '@/lib/event-content';
import { getSrcSet } from '@/lib/image-utils';

export default function JjettasHomeStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isHoveringCard, setIsHoveringCard] = useState(false);

  // Mouse tilt for 3D holographic card
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  // Scroll listener for pinned stage progress (0.0 to 1.0)
  useEffect(() => {
    const handleScroll = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;
      const progress = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Slide autoplay for active background photo
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % eventPhotos.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Derived animation phases matching JJettas:
  // Phase 1 (0 to 0.35): Hero intro & title unmask
  // Phase 2 (0.35 to 0.75): 3D Hero card pull-back and milestone card transitions
  // Phase 3 (0.75 to 1.0): Layered release into next section
  const heroScale = Math.max(1 - scrollProgress * 0.22, 0.78);
  const heroOpacity = scrollProgress > 0.85 ? Math.max(1 - (scrollProgress - 0.85) * 6, 0) : 1;
  const activeMilestoneIndex = Math.min(Math.floor(scrollProgress * 4), 3);

  const milestones = [
    {
      kicker: "ESTABLISHED HERITAGE",
      title: "30+ Years",
      subtitle: "Founder Imran Mirza's Industry Experience",
      detail: "Orchestrating high-stakes stadium galas, royal weddings, and VIP summits.",
      badge: "Industry Veteran"
    },
    {
      kicker: "PAN EVENTZ GENESIS",
      title: "Founded 2017",
      subtitle: "The Beginning of Bespoke Luxury",
      detail: "A singular creative agency bridging architectural stagecraft and white-glove hospitality.",
      badge: "Bespoke Atelier"
    },
    {
      kicker: "LANDMARK REACH",
      title: "2,500+ Galas",
      subtitle: "Executed Across 100+ Cities",
      detail: "From Mumbai to Udaipur, Dubai to Goa — flawless stadium acoustics and royal banquets.",
      badge: "National Excellence"
    },
    {
      kicker: "UNIFIED ARCHITECTURE",
      title: "One Team",
      subtitle: "Creative Planning & Sound Staging",
      detail: "In-house d&b audiotechnik line-arrays, 4K LED matrices, and end-to-end production.",
      badge: "Turnkey Production"
    }
  ];

  const currentPhoto = eventPhotos[currentSlide] || eventPhotos[0];

  return (
    <section 
      ref={stageRef} 
      data-section="home-stage" 
      className="relative w-full h-[320vh] bg-[#08090D] select-none"
    >
      {/* Sticky Fullscreen Pinned Pane (JJettas Signature Architecture) */}
      <div 
        data-home-pin="true" 
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between"
        style={{ opacity: heroOpacity }}
      >
        {/* Background Canvas Layer with Zoom and Gradient Vignette */}
        <div 
          className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
          style={{
            transform: `scale(${heroScale})`,
            transformOrigin: 'center center',
            transition: 'transform 0.1s ease-out',
            filter: `brightness(${Math.max(1 - scrollProgress * 0.5, 0.4)})`
          }}
        >
          {eventPhotos.map((photo, index) => (
            <img
              key={photo.id}
              src={photo.url}
              srcSet={getSrcSet(photo.url, [768, 1200, 1920])}
              sizes="100vw"
              alt={photo.title}
              width={1920}
              height={1080}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          {/* Deep Architectural Shading Vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090DEE] via-[#08090D88] to-[#08090D44]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-[#08090D99]" />
        </div>

        {/* Top Header / Progress Track */}
        <div className="relative z-20 flex items-center justify-between px-6 md:px-14 pt-28">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#E5C378] animate-ping" />
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#E5C378] uppercase">
              ORCHESTRATING GRANDEUR · INDIA & WORLDWIDE
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-xs tracking-widest text-neutral-400 font-mono">
            <span>SCROLL PROGRESS</span>
            <div className="w-28 h-1 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#D8BD88] to-[#E5C378] transition-all duration-75"
                style={{ width: `${Math.round(scrollProgress * 100)}%` }}
              />
            </div>
            <span>{Math.round(scrollProgress * 100)}%</span>
          </div>
        </div>

        {/* Middle Stage: JJettas Editorial Content Grid & Floating 3D Foil Card */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 px-6 md:px-14 items-center my-auto">
          
          {/* Left Column: Oversized Typography & Dynamic Scroll Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Stage Phase 0 & 1: Hero Editorial Text */}
            {scrollProgress < 0.38 ? (
              <div className="transition-all duration-500 transform translate-y-0 opacity-100">
                <p className="text-xs md:text-sm font-semibold tracking-[0.3em] text-[#E5C378] uppercase mb-4">
                  EVENT MANAGEMENT · LIVE PRODUCTION · INDIA
                </p>
                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-[#F8F4EB] leading-[1.05] font-serif">
                  Extraordinary events.<br />
                  <em className="italic font-serif text-[#E5C378]">Lasting impressions.</em>
                </h1>
                <p className="mt-6 text-sm md:text-lg text-neutral-300 max-w-xl leading-relaxed">
                  Corporate summits. Royal celebrations. Stadium-scale concerts. Welcome to Pan Eventz — backed by over 30 years of premier entertainment heritage.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link href="/contact" className="lx-button text-xs uppercase tracking-widest font-bold px-8 py-4">
                    Plan an Event <ArrowUpRight size={16} />
                  </Link>
                  <Link href="/media" className="lx-outline text-xs uppercase tracking-widest px-8 py-4">
                    Explore Moments
                  </Link>
                </div>
              </div>
            ) : (
              /* Stage Phase 2: Scrubbed Milestone Cards (JJettas Records Wipe) */
              <div className="transition-all duration-500 transform translate-y-0 opacity-100">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-[#E5C378]/15 text-[#E5C378] border border-[#E5C378]/30 mb-4">
                  {milestones[activeMilestoneIndex].badge}
                </span>
                <p className="text-xs font-mono tracking-[0.25em] text-[#D8BD88] uppercase mb-2">
                  {milestones[activeMilestoneIndex].kicker}
                </p>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-serif text-[#F8F4EB] font-normal leading-none tracking-tight">
                  {milestones[activeMilestoneIndex].title}
                </h2>
                <h3 className="text-xl md:text-2xl text-[#E5C378] font-serif mt-3">
                  {milestones[activeMilestoneIndex].subtitle}
                </h3>
                <p className="text-sm md:text-base text-neutral-300 mt-4 max-w-lg leading-relaxed">
                  {milestones[activeMilestoneIndex].detail}
                </p>

                {/* Milestone Stepper Indicators */}
                <div className="flex items-center gap-3 mt-8">
                  {milestones.map((_, idx) => (
                    <div 
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeMilestoneIndex 
                          ? 'w-10 bg-[#E5C378]' 
                          : 'w-3 bg-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: JJettas 3D Holographic Foil Card with Interactive Tilt */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div 
              data-hero-card="true"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHoveringCard(true)}
              onMouseLeave={() => {
                setIsHoveringCard(false);
                setMousePos({ x: 0.5, y: 0.5 });
              }}
              style={{
                perspective: '1400px'
              }}
              className="relative w-64 sm:w-80 md:w-96 aspect-[3/4] cursor-pointer"
            >
              {/* 3D Card Shell */}
              <div 
                className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.8)] border border-[#E5C378]/40 transition-transform duration-200 ease-out"
                style={{
                  transform: isHoveringCard 
                    ? `rotateX(${(mousePos.y - 0.5) * -24}deg) rotateY(${(mousePos.x - 0.5) * 24}deg) scale(1.04)`
                    : `rotateX(${(scrollProgress - 0.5) * -10}deg) rotateY(-8deg) scale(1)`
                }}
              >
                {/* Genuine Pan Eventz Image inside 3D Card */}
                <img
                  src={currentPhoto.url}
                  alt={currentPhoto.title}
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover"
                />

                {/* Holographic Iridescent Foil Sheen (JJettas Signature) */}
                <div 
                  className="absolute inset-0 pointer-events-none mix-blend-screen opacity-70 transition-opacity"
                  style={{
                    background: `linear-gradient(${mousePos.x * 360}deg, transparent 20%, rgba(229,195,120,0.4) 45%, rgba(255,255,255,0.7) 50%, rgba(229,195,120,0.4) 55%, transparent 80%)`,
                    backgroundSize: '200% 200%'
                  }}
                />

                {/* Card Editorial Badge & Caption */}
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/95 via-black/70 to-transparent">
                  <span className="text-[10px] font-mono tracking-widest text-[#E5C378] uppercase block mb-1">
                    {currentPhoto.category}
                  </span>
                  <h4 className="text-xl font-serif text-white font-medium">
                    {currentPhoto.title}
                  </h4>
                  <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
                    {currentPhoto.description}
                  </p>
                </div>

                {/* Gold Atelier Seal */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-[#E5C378]/60 flex items-center justify-center backdrop-blur-md">
                  <Sparkles size={16} className="text-[#E5C378]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Archive Carousel Controls & Live Slide Index */}
        <div className="relative z-20 flex items-center justify-between px-6 md:px-14 pb-8 border-t border-white/10">
          <div className="flex items-center gap-4 text-xs text-neutral-400">
            <span className="font-mono text-[#E5C378]">01 / ARCHIVE</span>
            <span className="hidden sm:inline">PAN EVENTZ CURATED PORTFOLIO</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous Slide"
              onClick={() => setCurrentSlide((prev) => (prev + eventPhotos.length - 1) % eventPhotos.length)}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#E5C378] hover:text-[#E5C378] transition-colors"
            >
              <ArrowLeft size={16} />
            </button>
            <span className="text-xs font-mono text-white px-2">
              {String(currentSlide + 1).padStart(2, '0')} / {String(eventPhotos.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label={isPaused ? "Play" : "Pause"}
              onClick={() => setIsPaused((prev) => !prev)}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#E5C378] hover:text-[#E5C378] transition-colors"
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
            <button
              type="button"
              aria-label="Next Slide"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % eventPhotos.length)}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#E5C378] hover:text-[#E5C378] transition-colors"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
