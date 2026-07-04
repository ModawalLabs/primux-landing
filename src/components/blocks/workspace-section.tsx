"use client";
import { FadeIn } from "@/components/ui/fade-in";

const FINDINGS = [
  {
    badge: 'RED',
    badgeColor: '#dc2626',
    title: 'Liability cap',
    body: 'Cap below market — exposes Acme on large claims. § 8.2',
  },
  {
    badge: 'WATCH',
    badgeColor: '#b45309',
    title: 'Auto-renewal',
    body: '60-day notice window — renewal obligation tracked. § 11.1',
  },
  {
    badge: 'CLEAR',
    badgeColor: '#15803d',
    title: 'Confidentiality',
    body: 'Survival period standard for this matter. § 6.4',
  },
];

export function WorkspaceSection() {
  return (
    <section id="product" className="bg-black py-28 px-4">

      {/* Eyebrow */}
      <FadeIn>
        <p className="text-xs tracking-[0.25em] uppercase mb-7 max-w-[73.6rem] mx-auto" style={{ color: '#7C3AED' }}>
          THE WORKSPACE
        </p>
      </FadeIn>

      {/* Heading */}
      <FadeIn delay={0.1}>
        <h2 className="text-5xl font-bold text-white mb-6 tracking-tight max-w-[73.6rem] mx-auto">
          Every phase in one surface.
        </h2>
      </FadeIn>

      {/* Subtext */}
      <FadeIn delay={0.2}>
        <p className="text-lg text-gray-400 mb-16 max-w-[73.6rem] mx-auto leading-relaxed">
          Draft, review, redline, and sign without leaving the document — with Ben
          in the corner, watching what you watch.
        </p>
      </FadeIn>

      {/* App window — max-w-5xl (64rem) × 1.15 = 73.6rem */}
      <FadeIn delay={0.3}>
      <div
        className="relative mx-auto rounded-2xl overflow-hidden border border-white/8 transition-all duration-500"
        style={{
          maxWidth: '73.6rem',
          background: '#000000',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.04)',
          transition: 'box-shadow 500ms ease, border-color 500ms ease',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            '0 0 80px rgba(124,58,237,0.18), 0 0 0 1px rgba(255,255,255,0.06)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            '0 0 0 1px rgba(255,255,255,0.04)';
        }}
      >

        {/* Browser chrome */}
        <div
          className="flex items-center gap-3 px-5 border-b border-white/5"
          style={{ background: '#000000', paddingTop: '13px', paddingBottom: '13px' }}
        >
          <div className="flex gap-2 flex-shrink-0">
            <div className="w-3.5 h-3.5 rounded-full" style={{ background: '#ff5f57' }} />
            <div className="w-3.5 h-3.5 rounded-full" style={{ background: '#febc2e' }} />
            <div className="w-3.5 h-3.5 rounded-full" style={{ background: '#28c840' }} />
          </div>
          <div className="flex-1 flex justify-center">
            <div
              className="px-5 py-1.5 rounded-md text-xs text-gray-500 font-mono"
              style={{ background: '#1c1c2e' }}
            >
              app.primux.law/matters/acme-msa/contracts/v3
            </div>
          </div>
          <div className="flex-shrink-0" style={{ width: '72px' }} />
        </div>

        {/* App body — 460px × 1.15 = 529px */}
        <div className="flex" style={{ height: '529px' }}>

          {/* Sidebar — 54px × 1.15 = 62px */}
          <div
            className="flex flex-col items-center pt-5 pb-5 gap-4 border-r border-white/5 flex-shrink-0"
            style={{ width: '62px', background: '#0b0b16' }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-4 flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #5B21B6, #A855F7)' }}
            >
              <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M12.4306 9.707C12.742 9.333 13.263 9.3 13.605 9.621L19.18 14.817C19.489 15.105 19.489 15.584 19.18 15.873L13.605 21.068C13.263 21.389 12.742 21.356 12.4306 19.999V9.707Z" fill="white" />
              </svg>
            </div>

            {[
              <svg key="doc" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" /></svg>,
              <svg key="grid" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>,
              <svg key="tag" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L9.568 3z" /><path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" /></svg>,
              <svg key="cal" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" /></svg>,
            ].map((icon, i) => (
              <div
                key={i}
                className="p-2.5 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white/6"
                style={{ color: i === 0 ? '#7C3AED' : '#4b5563' }}
              >
                {icon}
              </div>
            ))}
          </div>

          {/* Document area */}
          <div className="flex-1 relative overflow-hidden p-7" style={{ background: '#000000' }}>
            <p className="text-xs tracking-[0.18em] text-gray-600 uppercase mb-4">
              ACME MSA · V3 · IN REVIEW
            </p>
            <h3 className="text-2xl font-bold text-white mb-1.5">Master Services Agreement</h3>
            <p className="text-sm text-gray-600 mb-7">Acme Corp ↔ Globex Inc · Governing law: Delaware</p>

            {/* § 8.2 */}
            <p className="text-sm font-mono mb-2.5" style={{ color: '#7C3AED' }}>§ 8.2 — Limitation of liability</p>
            <p className="text-base text-gray-400 leading-relaxed mb-6">
              Each party's aggregate liability shall not exceed{' '}
              <span className="line-through" style={{ color: '#f87171' }}>the fees paid in the three (3)</span>{' '}
              <span style={{ color: '#4ade80' }}>months</span> preceding the claim.
            </p>

            {/* § 11.1 */}
            <p className="text-sm font-mono mb-2.5" style={{ color: '#7C3AED' }}>§ 11.1 — Term &amp; renewal</p>
            <p className="text-base text-gray-400 leading-relaxed mb-6">
              This Agreement renews automatically for successive one-year term...
            </p>

            {/* § 6.4 */}
            <p className="text-sm font-mono mb-2.5" style={{ color: '#7C3AED' }}>§ 6.4 — Confidentiality</p>
            <p className="text-base text-gray-400 leading-relaxed">
              Obligations of confidentiality survive termination for a period of thr...
            </p>

            {/* Ben chat overlay — 288px × 1.15 = 331px */}
            <div
              className="absolute bottom-6 right-5 rounded-xl border border-white/8 shadow-2xl overflow-hidden"
              style={{ width: '331px', background: '#16162a' }}
            >
              <div className="flex items-center gap-3 px-5 py-3.5 border-b border-white/5">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #5B21B6, #A855F7)' }}
                >
                  B
                </div>
                <div>
                  <p className="text-sm font-semibold text-white leading-none mb-1">Ben</p>
                  <p className="text-xs text-gray-500">following · § 8.2</p>
                </div>
              </div>

              <div className="px-5 py-3.5">
                <p className="text-xs text-gray-500 italic mb-2.5">"Push the liability cap — they'll fight it."</p>
                <p className="text-sm text-gray-300 leading-relaxed">
                  I drafted a redline raising the cap to 2× fees over 24 months and flagged it as a negotiation blocker. Want me to draft the counter-argument?
                </p>
                <div
                  className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs text-gray-400 border border-white/8"
                  style={{ background: '#000000' }}
                >
                  <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  DRAFTED REDLINE · § 8.2
                </div>
              </div>

              <div className="flex items-center gap-2 px-5 py-3.5 border-t border-white/5">
                <span className="flex-1 text-xs text-gray-600">Ask or speak to Ben...</span>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: '#5B21B6' }}
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Findings panel — 252px × 1.15 = 290px */}
          <div
            className="flex flex-col border-l border-white/5 p-5 gap-4 flex-shrink-0 overflow-y-auto"
            style={{ width: '290px', background: '#0b0b16' }}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs tracking-[0.18em] text-gray-600 uppercase">Findings</span>
              <span className="text-sm text-gray-500 font-medium">5</span>
            </div>

            <div className="rounded-lg p-4 border border-white/5" style={{ background: '#000000' }}>
              <p className="text-xs text-gray-600 mb-2">Overall risk</p>
              <p className="text-3xl font-bold" style={{ color: '#f59e0b' }}>High</p>
            </div>

            {FINDINGS.map(({ badge, badgeColor, title, body }) => (
              <div key={badge} className="rounded-lg p-4 border border-white/5" style={{ background: '#000000' }}>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded text-white tracking-wide"
                    style={{ background: badgeColor }}
                  >
                    {badge}
                  </span>
                  <span className="text-sm font-semibold text-white">{title}</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom fade overlay */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '20%',
            background: 'linear-gradient(to bottom, transparent, #000000)',
            pointerEvents: 'none',
          }}
        />
      </div>
      </FadeIn>

    </section>
  );
}
