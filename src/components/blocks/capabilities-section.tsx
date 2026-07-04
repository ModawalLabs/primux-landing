"use client";

import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";
import { FadeIn } from "@/components/ui/fade-in";
import {
  FileText, ShieldCheck, GitMerge,
  LayoutGrid, Zap, Fingerprint,
} from "lucide-react";

const CAPABILITIES = [
  {
    id: 1,
    title: "Draft from a sentence",
    date: "Stage 1",
    content: "Describe the deal in plain English. An Architect plans the structure, parallel Drafters write every section, and Polish resolves cross-references — a clean NDA, MSA, or license in minutes.",
    category: "Creation",
    icon: FileText,
    relatedIds: [2, 6],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 2,
    title: "Mission-control review",
    date: "Stage 2",
    content: "Seven specialist agents triage, score, and explain every clause with color-coded risk and counter-arguments.",
    category: "Analysis",
    icon: ShieldCheck,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 92,
  },
  {
    id: 3,
    title: "Redlines that apply themselves",
    date: "Stage 3",
    content: "Numbered edit suggestions with jump-to-clause arrows. Accept one and the document actually changes — versioned, not just flagged.",
    category: "Editing",
    icon: GitMerge,
    relatedIds: [2, 4],
    status: "completed" as const,
    energy: 85,
  },
  {
    id: 4,
    title: "Vault & column builder",
    date: "Stage 4",
    content: "Ask a column — \"renewal date\", \"cap amount\" — and get a sourced answer across every contract, deep-linked to the exact clause.",
    category: "Management",
    icon: LayoutGrid,
    relatedIds: [3, 5],
    status: "completed" as const,
    energy: 78,
  },
  {
    id: 5,
    title: "Living contracts",
    date: "Stage 5",
    content: "Obligations and renewal windows surface themselves on a calendar and in your inbox, before the deadline finds you.",
    category: "Intelligence",
    icon: Zap,
    relatedIds: [4, 6],
    status: "in-progress" as const,
    energy: 65,
  },
  {
    id: 6,
    title: "Signing & trust",
    date: "Stage 6",
    content: "Biometric signatures, tamper-proof document integrity, and a hash-chained audit trail built to survive litigation.",
    category: "Execution",
    icon: Fingerprint,
    relatedIds: [5, 1],
    status: "completed" as const,
    energy: 90,
  },
];

export function CapabilitiesSection() {
  return (
    <section className="bg-black py-32 px-4">
      <div className="max-w-[73.6rem] mx-auto" style={{ display: 'grid', gridTemplateColumns: '2fr 3fr', alignItems: 'center', gap: '150px' }}>

        {/* Left — text */}
        <FadeIn>
          <div style={{ paddingRight: '0px' }}>
            <p className="text-sm tracking-[0.25em] uppercase mb-6" style={{ color: '#7C3AED' }}>
              Capabilities
            </p>
            <h2
              className="font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: 'clamp(2.6rem, 5vw, 4rem)', letterSpacing: '-0.02em' }}
            >
              What an AI legal team feels like.
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              Drafting agents, a seven-stage reviewer, redlines that apply themselves, and a vault that answers questions — all on one contract.
            </p>
          </div>
        </FadeIn>

        {/* Right — orbital timeline */}
        <FadeIn delay={0.2}>
          <RadialOrbitalTimeline timelineData={CAPABILITIES} />
        </FadeIn>

      </div>
    </section>
  );
}
