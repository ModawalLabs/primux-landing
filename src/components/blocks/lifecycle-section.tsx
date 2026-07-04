"use client";
import { Lock, DollarSign, RefreshCw, FileText, AlertTriangle } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { ImageComparison } from "@/components/ui/image-comparison-slider";

/* ── State machine card ── */
const EDITABLE_STATES = ["Draft", "In review", "Negotiating"];
const APPROVAL_STATES = ["Approved", "In signing"];
const TERMINAL_STATES = ["Renewed", "Expired", "Terminated"];

function StateBox({ label, variant }: { label: string; variant: "editable" | "approval" | "sealed" | "living" | "terminal" }) {
  const styles: Record<string, React.CSSProperties> = {
    editable: { border: "1px solid rgba(124,58,237,0.5)", background: "rgba(124,58,237,0.08)", color: "rgba(255,255,255,0.85)" },
    approval: { border: "1px solid rgba(180,110,20,0.6)", background: "rgba(120,70,0,0.5)", color: "#fcd34d" },
    sealed:   { border: "1px solid rgba(16,185,129,0.5)", background: "rgba(6,78,59,0.6)",   color: "#6ee7b7" },
    living:   { border: "1px solid rgba(16,185,129,0.4)", background: "rgba(6,95,70,0.5)",   color: "#6ee7b7" },
    terminal: { border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.55)" },
  };
  return (
    <div style={{ ...styles[variant], borderRadius: "6px", padding: "8px 14px", fontSize: "13px", fontWeight: 500, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
      {label}
    </div>
  );
}

/* ── Living contract mockup ── */
const OBLIGATIONS = [
  { icon: DollarSign, iconBg: "#92400e", iconColor: "#fbbf24", title: "Payment — Net 30",    sub: "due 12 Jul · notify 7d before",       badge: "PENDING",   badgeStyle: { background: "rgba(146,64,14,0.5)",  color: "#fbbf24", border: "1px solid rgba(251,191,36,0.4)" } },
  { icon: RefreshCw,  iconBg: "#4c1d95", iconColor: "#a78bfa", title: "Renewal window",      sub: "opens 11 Jan 2027 · 60-day notice",   badge: "UPCOMING",  badgeStyle: { background: "rgba(76,29,149,0.5)",  color: "#a78bfa", border: "1px solid rgba(167,139,250,0.4)" } },
  { icon: FileText,   iconBg: "#064e3b", iconColor: "#34d399", title: "Quarterly report",    sub: "recurring · next 30 Sep",             badge: "ON TRACK",  badgeStyle: { background: "rgba(6,78,59,0.5)",    color: "#34d399", border: "1px solid rgba(52,211,153,0.4)" } },
  { icon: AlertTriangle, iconBg: "#7f1d1d", iconColor: "#f87171", title: "SLA — 99.9% uptime", sub: "monthly · 1 breach this quarter",   badge: "BREACHED",  badgeStyle: { background: "rgba(127,29,29,0.5)",  color: "#f87171", border: "1px solid rgba(248,113,113,0.4)" } },
];

const LIFECYCLE = [
  { label: "ACTIVE",    pct: 100, count: 142, color: "#34d399" },
  { label: "EXECUTED",  pct: 62,  count: 88,  color: "#2dd4bf" },
  { label: "IN REVIEW", pct: 24,  count: 34,  color: "#818cf8" },
  { label: "DRAFT",     pct: 15,  count: 21,  color: "#7c3aed" },
  { label: "EXPIRED",   pct: 6,   count: 9,   color: "#f87171" },
];

const EXPIRY = [
  { label: "≤ 30 DAYS",  pct: 12,  count: 7,  color: "#f87171" },
  { label: "31-60 DAYS", pct: 21,  count: 12, color: "#fbbf24" },
  { label: "61-90 DAYS", pct: 16,  count: 9,  color: "#60a5fa" },
  { label: "> 90 DAYS",  pct: 100, count: 58, color: "#4b5563" },
];

const CARD_BG = "#000000";
const PANEL_BG = "#000000";

export function LifecycleSection() {
  return (
    <section id="lifecycle" className="bg-black py-32 px-4">
      {/* ── Header ── */}
      <FadeIn>
      <div className="max-w-[73.6rem] mx-auto">
        <p className="text-sm tracking-[0.25em] uppercase mb-6" style={{ color: '#7C3AED' }}>
          Contract lifecycle management
        </p>
        <h2
          className="font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: 'clamp(2.6rem, 5vw, 4rem)', letterSpacing: '-0.02em' }}
        >
          A contract doesn&apos;t end at signature.
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Most tools stop at &ldquo;signed.&rdquo; Primux keeps the contract alive — locking it on execution, tracking its term, surfacing obligations before they&apos;re due, and managing renewal and expiry across your whole book.
        </p>
      </div>
      </FadeIn>

      {/* ── Image comparison slider ── */}
      <FadeIn delay={0.1}>
        <div style={{ marginTop: '48px', maxWidth: '73.6rem', marginLeft: 'auto', marginRight: 'auto' }}>
          <ImageComparison
            height={500}
            afterLabel="Acme MSA"
            beforeLabel="Portfolio analytics"
            afterContent={
              <div style={{ background: '#000000', padding: '28px 32px', height: '100%', overflow: 'hidden' }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                  <span style={{ fontSize: '22px', fontWeight: 700, color: '#fff' }}>Acme MSA</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', padding: '3px 10px', borderRadius: '4px', background: 'rgba(6,78,59,0.6)', color: '#34d399', border: '1px solid rgba(52,211,153,0.35)' }}>ACTIVE</span>
                </div>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '20px' }}>
                  Effective 12 Mar 2026 → ends 12 Mar 2027 · auto-renews · Delaware
                </p>
                {/* Countdown */}
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '8px', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '22px' }}>
                  <span style={{ fontSize: '40px', fontWeight: 800, color: '#f59e0b', lineHeight: 1 }}>38</span>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>days to the renewal window</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>60-day notice · Ben will remind you 10 Feb</p>
                  </div>
                </div>
                {/* Obligations */}
                <p style={{ fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', marginBottom: '12px' }}>OBLIGATIONS SURFACING THEMSELVES</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {OBLIGATIONS.map(({ icon: Icon, iconBg, iconColor, title, sub, badge, badgeStyle }) => (
                    <div key={title} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '10px 12px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={14} color={iconColor} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>{title}</p>
                        <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{sub}</p>
                      </div>
                      <span style={{ ...badgeStyle, fontSize: '10px', fontWeight: 700, letterSpacing: '0.07em', padding: '3px 8px', borderRadius: '4px', whiteSpace: 'nowrap', flexShrink: 0 }}>{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            }
            beforeContent={
              <div style={{ background: '#000000', padding: '28px 32px', height: '100%', overflow: 'hidden' }}>
                <p style={{ fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '20px' }}>Portfolio analytics</p>
                {/* Lifecycle distribution */}
                <p style={{ fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', marginBottom: '12px' }}>LIFECYCLE DISTRIBUTION</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '22px' }}>
                  {LIFECYCLE.map(({ label, pct, count, color }) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.45)', width: '64px', flexShrink: 0 }}>{label}</span>
                      <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: '999px' }} />
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', width: '28px', textAlign: 'right', flexShrink: 0 }}>{count}</span>
                    </div>
                  ))}
                </div>
                {/* Obligation compliance */}
                <p style={{ fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', marginBottom: '10px' }}>OBLIGATION COMPLIANCE</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '14px' }}>
                  {[
                    { n: '47',  label: 'Pending',   color: '#f59e0b' },
                    { n: '213', label: 'Satisfied', color: '#34d399' },
                    { n: '6',   label: 'Breached',  color: '#f87171' },
                    { n: '12',  label: 'Waived',    color: 'rgba(255,255,255,0.4)' },
                  ].map(({ n, label, color }) => (
                    <div key={label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '14px 16px' }}>
                      <p style={{ fontSize: '30px', fontWeight: 800, color, lineHeight: 1, marginBottom: '4px' }}>{n}</p>
                      <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{label}</p>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>Breach rate</span>
                  <span style={{ fontSize: '18px', fontWeight: 700, color: '#34d399' }}>2.7%</span>
                </div>
                {/* Expiry pipeline */}
                <p style={{ fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', marginBottom: '10px' }}>EXPIRY PIPELINE</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {EXPIRY.map(({ label, pct, count, color }) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.06em', color: 'rgba(255,255,255,0.45)', width: '68px', flexShrink: 0 }}>{label}</span>
                      <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: '999px' }} />
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', width: '28px', textAlign: 'right', flexShrink: 0 }}>{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            }
          />
        </div>
      </FadeIn>

      {/* ── State machine card ── */}
      {/* <FadeIn delay={0.15}>
      <div style={{ marginTop: '48px', maxWidth: '900px', marginLeft: 'auto', marginRight: 'auto', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '12px', background: '#0d0d0d', padding: '28px 32px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr', gap: '12px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div><span style={{ background: '#7C3AED', color: 'white', fontSize: '10px', fontFamily: 'monospace', fontWeight: 700, padding: '3px 8px', borderRadius: '4px', letterSpacing: '0.08em' }}>EDITABLE</span></div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.1em', paddingTop: '2px' }}>APPROVAL → SIGNING</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.4)', fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.1em', paddingTop: '2px' }}><Lock size={10} />SEALED</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.4)', fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.1em', paddingTop: '2px' }}><Lock size={10} />LIVING</div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.1em', paddingTop: '2px' }}>TERMINAL</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr', gap: '12px', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>{EDITABLE_STATES.map(s => <StateBox key={s} label={s} variant="editable" />)}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>{APPROVAL_STATES.map(s => <StateBox key={s} label={s} variant="approval" />)}</div>
          <div><StateBox label="Executed" variant="sealed" /></div>
          <div><StateBox label="Active" variant="living" /></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>{TERMINAL_STATES.map(s => <StateBox key={s} label={s} variant="terminal" />)}</div>
        </div>
        <p style={{ marginTop: '28px', textAlign: 'center', fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace', lineHeight: 1.6 }}>
          <span style={{ color: '#7C3AED', fontWeight: 700 }}>SINGLE-WRITER STATE MACHINE</span>
          {" — every transition is one database transaction with its own audit row. A contract"}<br />
          {"locks itself the moment it's approved, so no one edits a signed deal."}
        </p>
      </div>
      </FadeIn> */}

      {/* ── Living contract + portfolio analytics card — hidden ── */}
      {false && (
        <FadeIn delay={0.2}>
          <div style={{ position: 'relative', marginTop: '32px', maxWidth: '73.6rem', marginLeft: 'auto', marginRight: 'auto', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '12px', background: PANEL_BG, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr' }} />
        </FadeIn>
      )}

      {/* ── Footer caption ── */}
      <p style={{ marginTop: '28px', fontSize: '14px', color: 'rgba(255,255,255,0.45)', maxWidth: '73.6rem', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.7 }}>
        Every day at{' '}
        <code style={{ fontFamily: 'monospace', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '4px', padding: '1px 6px', color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>
          08:00 UTC
        </code>
        , Primux expires lapsed contracts and mints the next renewal window —
        so a deadline never finds you first.
      </p>


    </section>
  );
}
