"use client";

import { useEffect, useRef, useState, Suspense, lazy } from 'react';
const Spline = lazy(() => import('@splinetool/react-spline'));

function HeroSplineBackground() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', pointerEvents: 'auto', overflow: 'hidden' }}>
      <Suspense fallback={<div className="w-full h-screen bg-black" />}>
        <Spline
          style={{ width: '150%', height: '100vh', pointerEvents: 'auto', transform: 'translateX(-5%)', opacity: 0.6 }}
          scene="https://prod.spline.design/us3ALejTXl6usHZ7/scene.splinecode"
        />
      </Suspense>
      <div
        style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', pointerEvents: 'none',
          background: `
            linear-gradient(to right, rgba(0,0,0,0.8), transparent 30%, transparent 70%, rgba(0,0,0,0.8)),
            linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.9))
          `,
        }}
      />
    </div>
  );
}

function HeroContent() {
  return (
    <div className="text-left text-white px-6 flex flex-col items-start">

      {/* Badge */}
      <div className="inline-flex items-center gap-2.5 mb-10 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs tracking-[0.18em] uppercase text-gray-400">
        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
        NOW IN PRIVATE BETA · US COMMERCIAL CONTRACTS
      </div>

      {/* Heading */}
      <h1
        className="font-bold mb-14 leading-[1.02] tracking-tight max-w-7xl"
        style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: 'clamp(3.6rem, 9vw, 8.1rem)', letterSpacing: '-0.02em' }}
      >
        <span className="block text-white">The first light of</span>
        <em
          style={{
            fontStyle: 'italic',
            background: 'linear-gradient(90deg, #D4A09A 0%, #C2B2D4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          every contract.
        </em>
      </h1>

      <p className="mb-20 text-gray-300/75 max-w-5xl leading-relaxed font-light" style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.69rem)' }}>
        Primux owns a contract from the first prompt to its final expiry. Drafting, review,
        redlining, negotiation, signing, and renewal&nbsp;&mdash; phases of one living artifact,
        sharing one chat and one audit trail.
      </p>

      <div className="flex flex-col sm:flex-row items-start gap-6 pointer-events-auto">
        <a
          href="#"
          className="rounded-full px-10 py-4 font-semibold text-lg text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #7C3AED, #A855F7, #C026D3)',
            boxShadow: '0 0 24px rgba(124,58,237,0.35)',
          }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 36px rgba(124,58,237,0.6)')}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 24px rgba(124,58,237,0.35)')}
        >
          Request early access
        </a>
        <a
          href="#product"
          className="rounded-full px-10 py-4 font-medium text-lg text-gray-200 border border-white/15 bg-black/30 hover:border-white/40 hover:text-white transition-all duration-200 flex items-center gap-3 hover:scale-[1.02] active:scale-[0.98]"
          style={{ backdropFilter: 'blur(8px)' }}
        >
          <svg className="w-7 h-7 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
          Watch 2 min tour
        </a>
      </div>

      {/* Feature strip */}
      <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
        <span>Built for <strong className="text-gray-200 font-semibold">in-house counsel & small legal teams</strong></span>
        <span className="text-gray-600">•</span>
        <span><strong className="text-gray-200 font-semibold">7-stage</strong> AI review</span>
        <span className="text-gray-600">•</span>
        <span><strong className="text-gray-200 font-semibold">Biometric</strong> signing</span>
        <span className="text-gray-600">•</span>
        <span><strong className="text-gray-200 font-semibold">Litigation-ready</strong> audit trail</span>
      </div>
    </div>
  );
}

const NAV_LINKS = ['Product', 'Screens', 'Lifecycle', 'Ben', 'Security'] as const;

function Navbar() {
  const [hoveredNavItem, setHoveredNavItem] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(prev => !prev);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.pageYOffset > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = (itemName: string) => {
    const isHovered = hoveredNavItem === itemName;
    const isOtherHovered = hoveredNavItem !== null && !isHovered;
    const colorClass = isHovered ? 'text-white' : isOtherHovered ? 'text-gray-500' : 'text-gray-300';
    return `text-sm transition duration-150 ${colorClass}`;
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-20"
      style={{ backgroundColor: 'rgba(13,13,24,0.3)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', borderRadius: '0 0 15px 15px' }}
    >
      <div className="container mx-auto px-4 py-4 md:px-6 lg:px-8 flex items-center justify-between">

        {/* Left — wordmark */}
        <a href="#hero" className="text-white font-bold text-xl tracking-tight">Primux</a>

        {/* Middle — nav links */}
        <div className="hidden lg:flex items-center space-x-7" onMouseLeave={() => setHoveredNavItem(null)}>
          {NAV_LINKS.map(link => (
            <a
              key={link}
              href={link === 'Product' ? '#product' : link === 'Screens' ? '#screens' : link === 'Lifecycle' ? '#lifecycle' : link === 'Ben' ? '#ben' : link === 'Security' ? '#security' : '#'}
              className={navLinkClass(link)}
              onMouseEnter={() => setHoveredNavItem(link)}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right — actions */}
        <div className="flex items-center space-x-3">
          <a href="#" className="hidden sm:block text-gray-300 hover:text-white text-sm transition duration-150">
            Log in
          </a>
          <a
            href="#"
            className="font-semibold py-2 px-5 rounded-full text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            style={isScrolled
              ? { background: 'linear-gradient(135deg, #7C3AED, #A855F7)', color: '#ffffff', boxShadow: '0 0 16px rgba(124,58,237,0.4)' }
              : { background: '#ffffff', color: '#000000' }
            }
          >
            Request access
          </a>
          <button className="lg:hidden text-white p-2" onClick={toggleMobileMenu} aria-label="Toggle menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-black bg-opacity-70 border-t border-gray-700/30 absolute top-full left-0 right-0 z-30 overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-screen opacity-100 pointer-events-auto' : 'max-h-0 opacity-0 pointer-events-none'}`}
        style={{ backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
      >
        <div className="px-4 py-6 flex flex-col space-y-4">
          {NAV_LINKS.map(link => (
            <a
              key={link}
              href={link === 'Product' ? '#product' : link === 'Screens' ? '#screens' : link === 'Lifecycle' ? '#lifecycle' : link === 'Ben' ? '#ben' : link === 'Security' ? '#security' : '#'}
              className="text-gray-300 hover:text-white text-sm py-2 transition duration-150"
              onClick={toggleMobileMenu}
            >
              {link}
            </a>
          ))}
          <div className="pt-2 border-t border-gray-700/40 flex flex-col space-y-3">
            <a href="#" className="text-gray-300 hover:text-white text-sm py-2 transition duration-150" onClick={toggleMobileMenu}>Log in</a>
            <a href="#" className="bg-white text-black font-semibold py-2 px-5 rounded-full text-sm text-center hover:bg-gray-100 transition duration-150" onClick={toggleMobileMenu}>Request access</a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export const HeroSection = () => {
  const heroContentRef = useRef<HTMLDivElement>(null);
  const splineBgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => {
        const maxScroll = 400;
        const opacity = 1 - Math.min(window.pageYOffset / maxScroll, 1);
        if (heroContentRef.current) heroContentRef.current.style.opacity = opacity.toString();
        if (splineBgRef.current) splineBgRef.current.style.opacity = opacity.toString();
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="hero" className="relative">
      <Navbar />

      <div className="relative min-h-screen">
        <div ref={splineBgRef} className="absolute inset-0 z-0 pointer-events-auto">
          <HeroSplineBackground />
        </div>

        <div
          ref={heroContentRef}
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh',
            display: 'flex', justifyContent: 'flex-start', alignItems: 'center',
            paddingTop: '72px',
            zIndex: 10, pointerEvents: 'none',
          }}
        >
          <div className="container mx-auto">
            <HeroContent />
          </div>
        </div>
      </div>
    </div>
  );
};
