"use client";
import { FluidSphere } from "@/components/ui/fluid-sphere";
import { FadeIn } from "@/components/ui/fade-in";

export function MeetBenSection() {
  return (
    <section id="ben" className="bg-black py-32 px-4">
      <div className="max-w-[73.6rem] mx-auto">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>

          {/* Left — content */}
          <FadeIn>
            <div>
              <p className="text-sm font-bold tracking-[0.2em] uppercase mb-6" style={{ color: '#7C3AED' }}>
                Meet Ben
              </p>
              <h2
                className="font-bold text-white leading-tight mb-6"
                style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: 'clamp(2.6rem, 4vw, 3.8rem)', letterSpacing: '-0.02em' }}
              >
                A copilot that follows what you&apos;re looking at.
              </h2>
              <p className="text-gray-400 leading-relaxed mb-12" style={{ fontSize: '1.05rem' }}>
                Ben rides in a dock that never leaves — across every matter, contract, and envelope. Ask by voice or text. He drafts redlines, runs reviews, marks obligations, and sends for signing — gated by your approval, grounded in the clause in front of you.
              </p>

              {/* Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, auto)', gap: '40px', justifyContent: 'start' }}>
                {[
                  { value: '32+',   label: 'actions Ben can take' },
                  { value: 'Voice', label: 'first, hands-free' },
                  { value: 'Focus', label: 'aware context' },
                ].map(({ value, label }) => (
                  <div key={value}>
                    <p className="font-bold mb-1" style={{ fontSize: '1.75rem', color: '#7C3AED', fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
                      {value}
                    </p>
                    <p className="text-gray-500" style={{ fontSize: '0.8rem' }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right — fluid sphere */}
          {/* <FadeIn delay={0.2}> */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
              <FluidSphere scale={1.29} />
            </div>
          {/* </FadeIn> */}

        </div>
      </div>
    </section>
  );
}
