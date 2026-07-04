"use client";
import { FadeIn } from "@/components/ui/fade-in";

export function CtaSection() {
  return (
    <section className="relative bg-black overflow-hidden py-40 px-4 flex flex-col items-center justify-center text-center">

      {/* Purple radial glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: '-80px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '700px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.55) 0%, rgba(124,58,237,0.15) 45%, transparent 70%)',
          filter: 'blur(20px)',
          pointerEvents: 'none',
        }}
      />

      {/* Heading */}
      <FadeIn>
        <h2
          className="relative font-bold text-white leading-tight mb-6"
          style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: 'clamp(2rem, 4vw, 3.4rem)', letterSpacing: '-0.02em' }}
        >
          Start before the{' '}
          <span style={{
            fontStyle: 'italic',
            background: 'linear-gradient(90deg, #D4A09A 0%, #C2B2D4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            first
          </span>
          {' '}
          <span style={{ fontStyle: 'italic', color: '#9333ea' }}>clause</span>
          <span className="text-white" style={{ fontStyle: 'normal' }}>.</span>
        </h2>
      </FadeIn>

      {/* Subtext */}
      <FadeIn delay={0.15}>
        <p className="relative text-gray-400 mb-10 leading-relaxed" style={{ fontSize: '1rem', maxWidth: '420px' }}>
          Join the private beta and own the next contract end-to-end — from the first prompt to its final renewal.
        </p>
      </FadeIn>

      {/* Buttons */}
      <FadeIn delay={0.25}>
        <div className="relative flex items-center gap-4">
          <a
            href="#"
            className="font-semibold px-7 py-3 rounded-xl text-white text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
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
            href="#"
            className="font-medium px-7 py-3 rounded-xl text-white text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] hover:border-white/40 hover:text-white"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            Log in
          </a>
        </div>
      </FadeIn>

    </section>
  );
}
