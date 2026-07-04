import { Link2, UserCheck, Lock, GitBranch } from "lucide-react";
import { BeamsBackground } from "@/components/ui/beams-background";
import { FadeIn } from "@/components/ui/fade-in";

const PILLARS = [
  {
    icon: Link2,
    title: "Hash-chained audit",
    description: "Every action links to the last. Tamper with one row and the chain breaks — provably.",
  },
  {
    icon: UserCheck,
    title: "Biometric identity",
    description: "Signers verify with Persona before a signature is accepted. Server-enforced, not a UI hint.",
  },
  {
    icon: Lock,
    title: "Need-to-know walls",
    description: "Group and matter grants gate who sees what. Ethical walls, enforced at the query.",
  },
  {
    icon: GitBranch,
    title: "Single-writer state",
    description: "One code path writes contract state, in one transaction with its audit row. No drift, ever.",
  },
];

export function SecuritySection() {
  return (
    <section id="security">
    <BeamsBackground className="py-32 px-4" intensity="subtle" beamOpacity={0.65} speedMultiplier={0.9}>
      <div className="max-w-[73.6rem] mx-auto">

        {/* Header */}
        <FadeIn>
          <div className="max-w-2xl mb-20">
            <p className="text-sm font-bold tracking-[0.2em] uppercase mb-5" style={{ color: '#7C3AED' }}>
              Trust &amp; Security
            </p>
            <h2
              className="font-bold text-white leading-tight mb-5"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: 'clamp(2.6rem, 4vw, 3.8rem)', letterSpacing: '-0.02em' }}
            >
              Built to survive a deposition.
            </h2>
            <p className="text-gray-400 leading-relaxed" style={{ fontSize: '1.05rem' }}>
              Every state change is single-writer and audited. Integrity isn&apos;t a setting — it&apos;s the foundation.
            </p>
          </div>
        </FadeIn>

        {/* Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '48px' }}>
          {PILLARS.map(({ icon: Icon, title, description }, i) => (
            <FadeIn key={title} delay={0.1 + i * 0.1}>
              <div>
                <Icon size={28} style={{ color: '#7C3AED', marginBottom: '20px' }} />
                <h3 className="text-white font-semibold mb-3" style={{ fontSize: '1rem' }}>{title}</h3>
                <p className="text-gray-400 leading-relaxed" style={{ fontSize: '0.875rem' }}>{description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </BeamsBackground>
    </section>
  );
}
