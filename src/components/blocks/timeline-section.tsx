"use client";

import { useState } from 'react';
import { BeamsBackground } from '@/components/ui/beams-background';

const STAGES = [
  { label: 'DRAFT',     description: 'AI drafts from a prompt',           pos: 'bottom' },
  { label: 'REVIEW',    description: '7-stage risk scan',                  pos: 'top'    },
  { label: 'REDLINE',   description: 'edits that apply themselves',        pos: 'bottom' },
  { label: 'NEGOTIATE', description: 'counter-argument playbook',          pos: 'top'    },
  { label: 'SIGN',      description: 'biometric, audited',                 pos: 'bottom' },
  { label: 'TRACK',     description: 'obligations surface themselves',     pos: 'top'    },
  { label: 'RENEW',     description: 'before the deadline finds you',      pos: 'bottom' },
] as const;

export function TimelineSection() {
  const [hoveredStage, setHoveredStage] = useState<string | null>(null);

  return (
    <BeamsBackground className="bg-black py-32 px-4" intensity="subtle" beamOpacity={0.5} speedMultiplier={0.7}>

      {/* Eyebrow + Heading */}
      <div className="max-w-[73.6rem] mx-auto">
        <p className="text-sm tracking-[0.25em] uppercase mb-8" style={{ color: '#7C3AED' }}>
          ONE ARTIFACT · ONE AUDIT TRAIL
        </p>
        <h2 className="text-5xl font-bold text-white mb-28 tracking-tight">
          From dawn to renewal, on a single line.
        </h2>
      </div>

      {/* Timeline */}
      <div className="relative max-w-6xl mx-auto px-9">
        <div className="relative flex justify-between items-start">

          {/* Purple line — extends 7.5% beyond each side for 115% total width, rounded caps */}
          <div className="absolute top-[8px] h-[2px] rounded-full overflow-hidden" style={{ left: '-7.5%', right: '-7.5%' }}>
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to right, transparent, #5B21B6 8%, #7C3AED 40%, #7C3AED 60%, #5B21B6 92%, transparent)',
              }}
            />
            <div
              className="absolute top-0 h-full"
              style={{
                width: '44%',
                background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.55), transparent)',
                animation: 'pulse-traverse 3.6s linear infinite',
              }}
            />
          </div>

          {/* Nodes */}
          {STAGES.map((stage) => {
            const active = hoveredStage === stage.label;

            return (
              <div
                key={stage.label}
                className="relative flex flex-col items-center gap-4 z-10 cursor-pointer"
                onMouseEnter={() => setHoveredStage(stage.label)}
                onMouseLeave={() => setHoveredStage(null)}
              >
                {/* Description — TOP */}
                {stage.pos === 'top' && (
                  <span
                    className="absolute whitespace-nowrap pointer-events-none"
                    style={{
                      fontSize: '16px',
                      color: 'rgba(255,255,255,0.82)',
                      left: '50%',
                      bottom: 'calc(100% + 14px)',
                      transform: active
                        ? 'translateX(-50%) translateY(-4px)'
                        : 'translateX(-50%) translateY(0px)',
                      opacity: active ? 1 : 0,
                      transition: 'opacity 280ms ease, transform 280ms ease',
                    }}
                  >
                    {stage.description}
                  </span>
                )}

                {/* Circle */}
                <div
                  className="w-4 h-4 rounded-full border-2 transition-all duration-300 flex-shrink-0"
                  style={{
                    borderColor: active ? '#ffffff' : '#6D28D9',
                    backgroundColor: active ? 'rgba(109,40,217,0.35)' : '#08080f',
                    boxShadow: active ? '0 0 12px 3px rgba(139,92,246,0.75)' : 'none',
                  }}
                />

                {/* Label */}
                <span
                  className="text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 select-none"
                  style={{ color: active ? '#ffffff' : '#9ca3af' }}
                >
                  {stage.label}
                </span>

                {/* Description — BOTTOM */}
                {stage.pos === 'bottom' && (
                  <span
                    className="absolute whitespace-nowrap pointer-events-none"
                    style={{
                      fontSize: '16px',
                      color: 'rgba(255,255,255,0.82)',
                      left: '50%',
                      top: 'calc(100% + 6px)',
                      transform: active
                        ? 'translateX(-50%) translateY(4px)'
                        : 'translateX(-50%) translateY(0px)',
                      opacity: active ? 1 : 0,
                      transition: 'opacity 280ms ease, transform 280ms ease',
                    }}
                  >
                    {stage.description}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </BeamsBackground>
  );
}
