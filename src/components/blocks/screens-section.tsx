"use client";

import { useState } from 'react';
import { FluidSphere } from '@/components/ui/fluid-sphere';
import { FadeIn } from '@/components/ui/fade-in';

type TabId = 'ai-review' | 'vault-columns' | 'signing-audit' | 'ben-voice';

const TABS: { id: TabId; label: string }[] = [
  { id: 'ai-review',      label: 'AI REVIEW'       },
  { id: 'vault-columns',  label: 'VAULT & COLUMNS'  },
  { id: 'signing-audit',  label: 'SIGNING & AUDIT'  },
  { id: 'ben-voice',      label: 'BEN, BY VOICE'    },
];

const URL_MAP: Record<TabId, string> = {
  'ai-review':     'app.primux.law/matters/acme-msa/contracts/v3 · review',
  'vault-columns': 'app.primux.law/vault',
  'signing-audit': 'app.primux.law/matters/acme-msa/envelopes/e_9f2a',
  'ben-voice':     'app.primux.law/matters/acme-msa/contracts/v3 · Ben',
};

/* ─── AI REVIEW ─────────────────────────────────────────── */
function AiReviewMockup() {
  return (
    <div style={{ display: 'flex' }}>

      {/* Document panel */}
      <div style={{ flex: 1, padding: '28px 32px', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginBottom: '5px' }}>Acme MSA · v3</p>
            <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'white' }}>Master Services Agreement</h3>
          </div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px', flexShrink: 0,
            background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.28)',
            borderRadius: '6px', padding: '5px 11px',
            fontSize: '11px', fontWeight: 600, color: '#4ade80', letterSpacing: '0.05em',
          }}>
            ✓ REVIEW COMPLETE
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div style={{ borderLeft: '2px solid #ef4444', paddingLeft: '16px' }}>
            <p style={{ fontSize: '12px', color: '#f87171', marginBottom: '7px', fontFamily: 'monospace' }}>
              § 9.1 – Indemnification · flagged
            </p>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: '1.65' }}>
              Each party shall indemnify and hold harmless the other from any and all claims,{' '}
              <span style={{ background: 'rgba(234,179,8,0.22)', borderRadius: '3px', padding: '1px 4px', color: '#fbbf24' }}>
                without limitation
              </span>
              , arising from the performance of this Agreement.
            </p>
          </div>

          <div style={{ paddingLeft: '16px' }}>
            <p style={{ fontSize: '12px', color: '#fb923c', marginBottom: '7px', fontFamily: 'monospace' }}>
              § 8.2 – Limitation of liability
            </p>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: '1.65' }}>
              Aggregate liability shall not exceed the fees paid in the preceding twelve (12) months.
            </p>
          </div>

          <div style={{ paddingLeft: '16px' }}>
            <p style={{ fontSize: '12px', color: '#34d399', marginBottom: '7px', fontFamily: 'monospace' }}>
              § 11.1 – Term & renewal
            </p>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: '1.65' }}>
              Renews automatically for successive one-year terms unless either party gives 60 days' written notice.
            </p>
          </div>
        </div>
      </div>

      {/* Review panel */}
      <div style={{ width: '292px', flexShrink: 0, display: 'flex', flexDirection: 'column' }}>

        {/* Sub-tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', flexWrap: 'wrap' }}>
          {[
            { label: 'FINDINGS', count: 5, active: true },
            { label: 'REDLINES', count: 2, active: false },
            { label: 'AUDIT',    count: null, active: false },
            { label: 'CONTEXT',  count: 3, active: false },
          ].map(({ label, count, active }) => (
            <button key={label} style={{
              fontSize: '10px', letterSpacing: '0.1em', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px',
              color: active ? '#a78bfa' : 'rgba(255,255,255,0.35)', background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            }}>
              {label}
              {count != null && (
                <span style={{
                  background: active ? 'rgba(139,92,246,0.25)' : 'rgba(255,255,255,0.08)',
                  borderRadius: '4px', padding: '1px 5px', fontSize: '10px',
                }}>{count}</span>
              )}
            </button>
          ))}
        </div>

        {/* Stage dots */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#7c3aed' }} />
          ))}
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.38)', marginLeft: '5px', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
            7 STAGES · COMPLETE
          </span>
        </div>

        {/* Risk card */}
        <div style={{ margin: '12px', background: 'rgba(255,255,255,0.04)', borderRadius: '8px', padding: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '13px' }}>
            <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>RISK + COMPLIANCE</span>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#f87171', background: 'rgba(239,68,68,0.14)', border: '1px solid rgba(239,68,68,0.28)', borderRadius: '5px', padding: '2px 8px' }}>
              High · 68%
            </span>
          </div>

          {[
            { label: 'Indemnification', pct: 87, color: '#ef4444' },
            { label: 'Liability',       pct: 68, color: '#f97316' },
            { label: 'Payment terms',   pct: 44, color: '#eab308' },
            { label: 'Confidentiality', pct: 14, color: '#22c55e' },
          ].map(({ label, pct, color }) => (
            <div key={label} style={{ marginBottom: '9px' }}>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)', display: 'block', marginBottom: '4px' }}>{label}</span>
              <div style={{ height: '3px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px' }}>
                <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: '2px' }} />
              </div>
            </div>
          ))}

          <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {[
              { label: 'US data privacy',    badge: 'FLAGGED',   color: '#f87171', bg: 'rgba(239,68,68,0.15)'   },
              { label: 'SOC 2',             badge: 'MENTIONED', color: '#fbbf24', bg: 'rgba(245,158,11,0.15)'  },
              { label: 'US export controls', badge: 'CLEAN',     color: '#4ade80', bg: 'rgba(34,197,94,0.13)'   },
            ].map(({ label, badge, color, bg }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)' }}>{label}</span>
                <span style={{ fontSize: '10px', fontWeight: 600, color, background: bg, borderRadius: '4px', padding: '2px 7px', letterSpacing: '0.05em' }}>
                  {badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Negotiation playbook */}
        <div style={{ margin: '0 12px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: '8px', padding: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>NEGOTIATION PLAYBOOK</span>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#f87171', background: 'rgba(239,68,68,0.14)', borderRadius: '5px', padding: '2px 8px' }}>
              1 MUST FIX
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, color: 'rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '4px', padding: '2px 7px', letterSpacing: '0.08em' }}>
              HOLD FIRM
            </span>
            <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.78)' }}>Liability cap</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── VAULT & COLUMNS ────────────────────────────────────── */

const DocIcon = () => (
  <svg width="13" height="14" viewBox="0 0 13 14" fill="none" style={{ flexShrink: 0, marginTop: '1px' }}>
    <rect x="1" y="1" width="11" height="12" rx="1.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
    <line x1="3.5" y1="4.5" x2="9.5" y2="4.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeLinecap="round" />
    <line x1="3.5" y1="7"   x2="9.5" y2="7"   stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeLinecap="round" />
    <line x1="3.5" y1="9.5" x2="7"   y2="9.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

function Dot({ color }: { color: string }) {
  return <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: color, flexShrink: 0 }} />;
}

function VaultColumnsMockup() {
  const COLS = '2fr 1.45fr 1.45fr 1.2fr 0.9fr 0.78fr';

  const rows = [
    {
      name: 'Acme MSA',      sub: 'Acme Inc. Acquisition',
      renewal: { dot: '#22c55e', date: '12 Mar 2027', ref: '§ 11.1', sev: 'high',  sevColor: '#f87171'  },
      liability: { dot: '#22c55e', val: '12-month fees',    ref: '§ 8.2',  sev: 'watch', sevColor: '#fbbf24', border: false },
      gov: { dot: '#22c55e', law: 'Delaware',   ref: '§ 15' },
      auto: true,
      risk: { label: 'RISK 47', color: '#f59e0b', bg: 'rgba(180,83,9,0.55)' },
    },
    {
      name: 'Globex NDA',    sub: 'Globex Renewal',
      renewal: { dot: '#4b5563', date: '—',          ref: '',       sev: '',      sevColor: 'transparent' },
      liability: { dot: '#22c55e', val: 'Mutual, uncapped', ref: '§ 6.2',  sev: 'risk',  sevColor: '#f87171', border: true  },
      gov: { dot: '#22c55e', law: 'New York',   ref: '§ 12' },
      auto: false,
      risk: { label: 'RISK 30', color: '#f59e0b', bg: 'rgba(180,83,9,0.55)' },
    },
    {
      name: 'Initech License', sub: 'Initech Platform',
      renewal: { dot: '#22c55e', date: '01 Jan 2027', ref: '§ 4.1',  sev: 'high',  sevColor: '#f87171'  },
      liability: { dot: '#22c55e', val: '$5M cap',          ref: '§ 9.3',  sev: 'ok',    sevColor: '#4ade80', border: false },
      gov: { dot: '#22c55e', law: 'California', ref: '§ 14' },
      auto: true,
      risk: { label: 'CLEAN',   color: 'rgba(255,255,255,0.45)', bg: 'rgba(255,255,255,0.08)' },
    },
    {
      name: 'Umbrella SaaS', sub: 'Umbrella Corp',
      renewal: { dot: '#22c55e', date: '30 Sep 2026', ref: '§ 3.2',  sev: 'high',  sevColor: '#f87171'  },
      liability: { dot: '#22c55e', val: '$1M cap',          ref: '§ 7.1',  sev: 'watch', sevColor: '#fbbf24', border: false },
      gov: { dot: '#22c55e', law: 'Delaware',   ref: '§ 11' },
      auto: true,
      risk: { label: 'RISK 30', color: '#f59e0b', bg: 'rgba(180,83,9,0.55)' },
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>

      {/* Search + filter bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        {/* Search */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '8px', padding: '8px 14px' }}>
          <svg width="13" height="13" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
            <circle cx="9" cy="9" r="6" stroke="rgba(255,255,255,0.3)" strokeWidth="1.8" />
            <line x1="13.5" y1="13.5" x2="17" y2="17" stroke="rgba(255,255,255,0.3)" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.28)' }}>Search 312 contracts...</span>
        </div>

        {/* Active column chips */}
        {['RENEWAL DATE', 'LIABILITY CAP'].map(chip => (
          <div key={chip} style={{
            fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', color: '#a78bfa',
            border: '1px solid rgba(139,92,246,0.5)', borderRadius: '6px',
            padding: '6px 11px', whiteSpace: 'nowrap', background: 'rgba(139,92,246,0.08)', cursor: 'pointer',
          }}>
            {chip}
          </div>
        ))}

        {/* Suggest columns */}
        <button style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', color: 'white',
          background: 'linear-gradient(135deg, #7C3AED, #A855F7)', border: 'none',
          borderRadius: '6px', padding: '6px 12px', cursor: 'pointer', whiteSpace: 'nowrap',
        }}>
          <svg width="11" height="11" viewBox="0 0 20 20" fill="white">
            <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.998.64-1.879 1.5-2.38a4 4 0 10-7 0c.86.5 1.485 1.382 1.5 2.38h4z"/>
          </svg>
          SUGGEST COLUMNS
        </button>
      </div>

      {/* Table */}
      <div style={{ flex: 1 }}>
        {/* Column headers */}
        <div style={{ display: 'grid', gridTemplateColumns: COLS, padding: '10px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          {['CONTRACT', 'RENEWAL DATE', 'LIABILITY CAP', 'GOVERNING LAW', 'AUTO-RENEWS', 'RISK'].map(h => (
            <span key={h} style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em', fontWeight: 600 }}>{h}</span>
          ))}
        </div>

        {/* Data rows */}
        {rows.map((row, i) => (
          <div key={row.name} style={{
            display: 'grid', gridTemplateColumns: COLS,
            padding: '14px 20px',
            borderBottom: i < rows.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
            alignItems: 'start', cursor: 'pointer',
          }}>

            {/* CONTRACT */}
            <div style={{ display: 'flex', gap: '9px', alignItems: 'flex-start' }}>
              <DocIcon />
              <div>
                <p style={{ fontSize: '13px', fontWeight: 600, color: 'white', marginBottom: '2px' }}>{row.name}</p>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.32)' }}>{row.sub}</p>
              </div>
            </div>

            {/* RENEWAL DATE */}
            <div style={{ display: 'flex', gap: '7px', alignItems: 'flex-start', paddingTop: '1px' }}>
              <Dot color={row.renewal.dot} />
              <div>
                <p style={{ fontSize: '12px', color: row.renewal.date === '—' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.82)', marginBottom: '2px' }}>
                  {row.renewal.date}
                </p>
                {row.renewal.ref && (
                  <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace' }}>
                    {row.renewal.ref} · <span style={{ color: row.renewal.sevColor }}>{row.renewal.sev}</span>
                  </p>
                )}
              </div>
            </div>

            {/* LIABILITY CAP */}
            <div style={{
              display: 'flex', gap: '7px', alignItems: 'flex-start', paddingTop: '1px',
              borderLeft: row.liability.border ? '2px solid rgba(239,68,68,0.55)' : '2px solid transparent',
              paddingLeft: '6px',
            }}>
              <Dot color={row.liability.dot} />
              <div>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.82)', marginBottom: '2px' }}>{row.liability.val}</p>
                <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace' }}>
                  {row.liability.ref} · <span style={{ color: row.liability.sevColor }}>{row.liability.sev}</span>
                </p>
              </div>
            </div>

            {/* GOVERNING LAW */}
            <div style={{ display: 'flex', gap: '7px', alignItems: 'flex-start', paddingTop: '1px' }}>
              <Dot color={row.gov.dot} />
              <div>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.82)', marginBottom: '2px' }}>{row.gov.law}</p>
                <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace' }}>{row.gov.ref}</p>
              </div>
            </div>

            {/* AUTO-RENEWS */}
            <div style={{ paddingTop: '2px' }}>
              <span style={{ fontSize: '12px', color: row.auto ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.35)' }}>
                {row.auto ? 'Yes ↻' : 'No'}
              </span>
            </div>

            {/* RISK */}
            <div style={{ paddingTop: '1px' }}>
              <span style={{
                fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em',
                color: row.risk.color, background: row.risk.bg,
                borderRadius: '5px', padding: '3px 8px', display: 'inline-block',
              }}>
                {row.risk.label}
              </span>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── SIGNING & AUDIT ────────────────────────────────────── */
function SigningAuditMockup() {
  const auditEvents = [
    {
      dot: '#8b5cf6', badge: 'OWNER',  badgeBg: 'rgba(109,40,217,0.35)', badgeColor: '#c4b5fd',
      title: 'Envelope created',
      sub: null,
      hash: 'entryHash 3a9i_f2 ← previousHash 0000_00',
    },
    {
      dot: '#6b7280', badge: 'SYSTEM', badgeBg: 'rgba(255,255,255,0.08)', badgeColor: 'rgba(255,255,255,0.5)',
      title: 'Sent to signers · invites emailed',
      sub: null,
      hash: 'entryHash 7c20_aa ← 3a9i_f2',
    },
    {
      dot: '#8b5cf6', badge: 'SIGNER', badgeBg: 'rgba(180,83,9,0.4)',    badgeColor: '#fbbf24',
      title: 'Jordan Reyes signed',
      sub: '73.2.18.x  ·  Chrome · macOS',
      hash: 'entryHash b14e_91 ← 7c20_aa',
    },
    {
      dot: '#8b5cf6', badge: 'SIGNER', badgeBg: 'rgba(180,83,9,0.4)',    badgeColor: '#fbbf24',
      title: 'Alice Chen verified & signed',
      sub: '24.118.6.x  ·  Safari · iOS',
      hash: 'entryHash c8f3_07 ← b14e_91',
    },
    {
      dot: '#22c55e', badge: 'SYSTEM', badgeBg: 'rgba(255,255,255,0.08)', badgeColor: 'rgba(255,255,255,0.5)',
      title: 'Certificate sealed',
      sub: null,
      hash: 'entryHash d41c_7a ← c8f3_07',
    },
    {
      dot: '#22c55e', badge: 'SYSTEM', badgeBg: 'rgba(255,255,255,0.08)', badgeColor: 'rgba(255,255,255,0.5)',
      title: 'Contract executed → Active',
      sub: null,
      hash: 'entryHash e0a2_5d ← d41c_7a',
    },
  ];

  return (
    <div style={{ display: 'flex' }}>

      {/* ── Left: Envelope panel ── */}
      <div style={{ flex: 1, padding: '22px 24px', borderRight: '1px solid rgba(255,255,255,0.07)', minWidth: 0 }}>

        {/* Envelope header */}
        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.14em', marginBottom: '8px' }}>ENVELOPE</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '18px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'white', lineHeight: 1.25, maxWidth: '62%' }}>
            Master Services Agreement
          </h3>
          <span style={{
            fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em',
            color: '#4ade80', border: '1px solid rgba(74,222,128,0.45)',
            background: 'rgba(74,222,128,0.08)', borderRadius: '6px', padding: '4px 10px', whiteSpace: 'nowrap', flexShrink: 0,
          }}>
            COMPLETED
          </span>
        </div>

        <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', marginBottom: '18px' }} />

        {/* Signers */}
        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.32)', letterSpacing: '0.13em', marginBottom: '14px' }}>
          SIGNERS · 2 OF 2 SIGNED
        </p>

        {[
          { initials: 'AC', name: 'Alice Chen',   org: 'Acme Corp',  time: '2:34 PM' },
          { initials: 'JR', name: 'Jordan Reyes', org: 'Globex Inc', time: '2:31 PM' },
        ].map((s, i, arr) => (
          <div key={s.name}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingBottom: '14px' }}>
              {/* Avatar */}
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0,
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.04em',
              }}>
                {s.initials}
              </div>
              <div>
                <p style={{ fontSize: '13px', fontWeight: 600, color: 'white', marginBottom: '2px' }}>
                  {s.name} <span style={{ fontWeight: 400, color: 'rgba(255,255,255,0.38)', fontSize: '12px' }}>· {s.org}</span>
                </p>
                <p style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
                  {/* Shield icon */}
                  <svg width="11" height="11" viewBox="0 0 20 20" fill="#4ade80" style={{ flexShrink: 0 }}>
                    <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z" clipRule="evenodd"/>
                  </svg>
                  Identity verified · signed {s.time}
                </p>
              </div>
            </div>
            {i < arr.length - 1 && <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', marginBottom: '14px' }} />}
          </div>
        ))}

        <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '6px 0 16px' }} />

        {/* Certificate sealed card */}
        <div style={{
          border: '1px solid rgba(34,197,94,0.28)', borderRadius: '10px', padding: '16px 18px',
          background: 'rgba(16,185,129,0.06)',
        }}>
          {/* Card heading */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <svg width="14" height="14" viewBox="0 0 20 20" fill="#4ade80" style={{ flexShrink: 0 }}>
              <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zm2.707 4.707a1 1 0 00-1.414-1.414L9 7.586 7.707 6.293a1 1 0 00-1.414 1.414L9 10.414l3.707-3.763z" clipRule="evenodd"/>
            </svg>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#4ade80' }}>Envelope certificate sealed</span>
          </div>

          {/* Hash data */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div>
              <p style={{ fontSize: '9px', color: 'rgba(74,222,128,0.55)', letterSpacing: '0.14em', marginBottom: '2px' }}>SEALED</p>
              <p style={{ fontSize: '11px', color: '#4ade80', fontFamily: 'monospace' }}>6/27/2026, 2:34:05 PM</p>
            </div>
            <div>
              <p style={{ fontSize: '9px', color: 'rgba(74,222,128,0.55)', letterSpacing: '0.14em', marginBottom: '2px' }}>DOCUMENT HASH · SHA-256</p>
              <p style={{ fontSize: '11px', color: '#4ade80', fontFamily: 'monospace' }}>9f2a3c7e1b_d41c8e7a (64 hex)</p>
            </div>
            <div>
              <p style={{ fontSize: '9px', color: 'rgba(74,222,128,0.55)', letterSpacing: '0.14em', marginBottom: '2px' }}>HMAC</p>
              <p style={{ fontSize: '11px', color: '#4ade80', fontFamily: 'monospace' }}>4b81f0a9_2e7c1a9f0</p>
            </div>
          </div>

          {/* Download button */}
          <button style={{
            marginTop: '14px', display: 'inline-flex', alignItems: 'center', gap: '6px',
            fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', color: '#4ade80', fontFamily: 'monospace',
            background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(34,197,94,0.3)',
            borderRadius: '6px', padding: '6px 12px', cursor: 'pointer',
          }}>
            DOWNLOAD CERTIFICATE JSON
            <span style={{ fontSize: '12px' }}>↗</span>
          </button>
        </div>
      </div>

      {/* ── Right: Audit chain ── */}
      <div style={{ flex: 1, padding: '22px 20px', minWidth: 0 }}>
        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.32)', letterSpacing: '0.14em', marginBottom: '18px' }}>
          AUDIT CHAIN · HASH-CHAINED
        </p>

        {auditEvents.map((ev, i, arr) => (
          <div key={i} style={{ display: 'flex', gap: '12px' }}>
            {/* Dot + line */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, width: '12px' }}>
              <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: ev.dot, marginTop: '3px', flexShrink: 0 }} />
              {i < arr.length - 1 && (
                <div style={{ width: '1px', flex: 1, background: 'rgba(255,255,255,0.1)', minHeight: '24px', marginTop: '4px' }} />
              )}
            </div>

            {/* Content */}
            <div style={{ paddingBottom: i < arr.length - 1 ? '16px' : '0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '4px' }}>
                <span style={{
                  fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em',
                  color: ev.badgeColor, background: ev.badgeBg,
                  borderRadius: '4px', padding: '2px 6px',
                }}>
                  {ev.badge}
                </span>
                <span style={{ fontSize: '12px', fontWeight: 500, color: 'rgba(255,255,255,0.85)' }}>{ev.title}</span>
              </div>

              {ev.sub && (
                <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', marginBottom: '3px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {/* IP icon */}
                  <svg width="9" height="9" viewBox="0 0 20 20" fill="currentColor" style={{ flexShrink: 0, opacity: 0.5 }}>
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  {ev.sub.split('  ·  ')[0]}
                  <span style={{ opacity: 0.4 }}>·</span>
                  {/* Browser icon */}
                  <svg width="9" height="9" viewBox="0 0 20 20" fill="currentColor" style={{ flexShrink: 0, opacity: 0.5 }}>
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-2 0c0 .993-.241 1.929-.668 2.754l-1.524-1.525a3.997 3.997 0 00.078-2.183l1.562-1.562C15.802 8.249 16 9.1 16 10zm-5.165 3.913l1.58 1.58A5.98 5.98 0 0110 16a5.976 5.976 0 01-2.516-.552l1.562-1.562a4.006 4.006 0 001.789.027zm-4.677-2.796a4.002 4.002 0 01-.041-2.08l-.08.08-1.53-1.533A5.98 5.98 0 004 10c0 .954.223 1.856.619 2.657l1.54-1.54zm1.088-6.45A5.974 5.974 0 0110 4c.954 0 1.856.223 2.657.619l-1.54 1.54a4.002 4.002 0 00-2.346.033L7.246 4.668zM12 10a2 2 0 11-4 0 2 2 0 014 0z" clipRule="evenodd"/>
                  </svg>
                  {ev.sub.split('  ·  ')[1]}
                </p>
              )}

              <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)', fontFamily: 'monospace' }}>{ev.hash}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── BEN, BY VOICE ──────────────────────────────────────── */

const BenAvatar = ({ size = 38 }: { size?: number }) => (
  <div style={{
    width: `${size}px`, height: `${size}px`, borderRadius: '50%', flexShrink: 0,
    background: 'radial-gradient(circle at 38% 32%, #d8b4fe, #7c3aed 52%, #2e1065)',
  }} />
);

function BenVoiceMockup() {
  return (
    <div style={{ padding: '28px 32px', background: '#000000', display: 'flex', gap: '24px', alignItems: 'stretch' }}>

      {/* Left: fluid sphere animation */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <p style={{
          position: 'absolute', top: '16px', left: '18px', zIndex: 10,
          fontSize: '32px', fontWeight: 700, fontStyle: 'bold',
          fontFamily: 'var(--font-cormorant), Georgia, serif',
          lineHeight: 1, pointerEvents: 'none',
          background: 'linear-gradient(90deg, #D4A09A 0%, #C2B2D4 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          Hello, I am Ben
        </p>
        <FluidSphere />
        <button style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          marginTop: '-50px', marginBottom: '4px',
          padding: '10px 22px', borderRadius: '999px',
          background: '#000', border: '1px solid rgba(255,255,255,0.22)',
          color: 'white', fontSize: '13px', fontWeight: 500,
          letterSpacing: '0.03em', cursor: 'pointer',
          boxShadow: '0 0 18px 4px rgba(139,92,246,0.35)',
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="2" width="6" height="13" rx="3" />
            <path d="M5 10a7 7 0 0 0 14 0" />
            <line x1="12" y1="19" x2="12" y2="22" />
            <line x1="9"  y1="22" x2="15" y2="22" />
          </svg>
          Listening
        </button>
      </div>

      {/* Right: Ben chat widget */}
      <div style={{ flex: 1 }}>
      <div style={{
        border: '1px solid rgba(255,255,255,0.09)', borderRadius: '14px',
        overflow: 'hidden', background: '#000000',
      }}>

        {/* Ben header row */}
        <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BenAvatar size={38} />
            <div>
              <p style={{ fontSize: '14px', fontWeight: 700, color: 'white', lineHeight: 1.2 }}>Ben</p>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)', marginTop: '2px' }}>following you</p>
            </div>
          </div>

          {/* Context chip */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            border: '1px solid rgba(139,92,246,0.45)', borderRadius: '20px',
            padding: '5px 12px', background: 'rgba(139,92,246,0.09)',
          }}>
            <svg width="11" height="11" viewBox="0 0 20 20" fill="#a78bfa">
              <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
            </svg>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#a78bfa', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>
              THIS CONTRACT · § 8.2
            </span>
          </div>
        </div>

        {/* Messages */}
        <div style={{ padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: '18px' }}>

          {/* User message */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', alignItems: 'flex-start' }}>
            <div style={{
              maxWidth: '76%', padding: '13px 16px', borderRadius: '14px 14px 2px 14px',
              background: 'linear-gradient(135deg, #5B21B6, #7C3AED)',
              fontSize: '14px', color: 'white', lineHeight: '1.55',
            }}>
              Acme keeps pushing on liability. Run a fresh review and draft the redline you'd recommend.
            </div>
            <div style={{
              width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0, marginTop: '2px',
              background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.55)',
            }}>
              A
            </div>
          </div>

          {/* Ben response */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <BenAvatar size={36} />
            <div style={{ flex: 1, minWidth: 0 }}>

              {/* Response bubble */}
              <div style={{
                padding: '13px 15px', borderRadius: '2px 14px 14px 14px',
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                fontSize: '14px', color: 'rgba(255,255,255,0.82)', lineHeight: '1.6', marginBottom: '10px',
              }}>
                Done. The reviewer flagged 5 issues — liability is the only red. I raised the cap to 2× fees over 24 months and marked it a negotiation blocker.
              </div>

              {/* Action chips */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '10px' }}>
                {[
                  { icon: '▷', label: 'RAN REVIEW · 5 FINDINGS' },
                  { icon: '✏',  label: 'DRAFTED REDLINE · § 8.2'  },
                ].map(chip => (
                  <div key={chip.label} style={{
                    display: 'inline-flex', alignItems: 'center', gap: '7px', width: 'fit-content',
                    border: '1px solid rgba(16,185,129,0.35)', borderRadius: '6px',
                    padding: '5px 11px', background: 'rgba(16,185,129,0.07)',
                    fontSize: '10px', fontWeight: 700, color: '#4ade80', letterSpacing: '0.09em',
                  }}>
                    <span style={{ fontSize: '11px', lineHeight: 1 }}>{chip.icon}</span>
                    {chip.label}
                  </div>
                ))}
              </div>

              {/* Finding card */}
              <div style={{
                border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px',
                padding: '12px 14px', background: 'rgba(30,10,10,0.7)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '7px' }}>
                  <span style={{
                    fontSize: '10px', fontWeight: 800, color: 'white',
                    background: '#dc2626', borderRadius: '4px', padding: '2px 7px', letterSpacing: '0.07em',
                  }}>HIGH</span>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'white' }}>§ 8.2 — Limitation of liability</span>
                </div>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.48)', marginBottom: '9px', lineHeight: '1.5' }}>
                  Cap below market — exposes Acme on large claims.
                </p>
                <span style={{ fontSize: '11px', color: '#7c3aed', fontFamily: 'monospace', cursor: 'pointer' }}>
                  View in document ↗
                </span>
              </div>
            </div>
          </div>
        </div>


      </div>
      </div>{/* end right column */}
    </div>
  );
}

/* ─── Main export ────────────────────────────────────────── */
export function ScreensSection() {
  const [activeTab, setActiveTab] = useState<TabId>('ai-review');

  return (
    <section id="screens" className="bg-black py-32 px-4">

      {/* Header */}
      <FadeIn>
        <div className="max-w-[73.6rem] mx-auto mb-14">
          <p className="text-sm tracking-[0.25em] uppercase mb-6" style={{ color: '#7C3AED' }}>
            INSIDE THE PRODUCT
          </p>
          <h2
            className="font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: 'clamp(2.6rem, 5vw, 4rem)', letterSpacing: '-0.02em' }}
          >
            More places where the work happens.
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Real surfaces from the app — the seven-stage reviewer, the extraction
            grid, the signing vault with its audit chain, and Ben taking action by voice.
          </p>
        </div>
      </FadeIn>

      {/* Tab buttons */}
      <FadeIn delay={0.15}>
      <div className="max-w-[73.6rem] mx-auto flex gap-3 mb-12 flex-wrap">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="px-6 py-2.5 rounded-full text-xs font-semibold transition-all duration-200"
            style={{
              letterSpacing: '0.14em',
              ...(activeTab === tab.id
                ? { background: 'linear-gradient(135deg, #7C3AED, #A855F7)', color: '#ffffff', border: '1px solid transparent' }
                : { background: 'transparent', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.16)' }
              ),
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      </FadeIn>

      {/* App window */}
      <div className="max-w-[73.6rem] mx-auto">
        <div style={{
          position: 'relative',
          background: '#000000',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: '14px',
          overflow: 'hidden',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.04), 0 32px 80px rgba(0,0,0,0.55)',
        }}>
          {/* Browser chrome */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 16px', background: '#000000', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
              {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                <div key={c} style={{ width: '11px', height: '11px', borderRadius: '50%', background: c }} />
              ))}
            </div>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '6px', padding: '4px 14px', fontSize: '11px', color: 'rgba(255,255,255,0.38)', fontFamily: 'monospace' }}>
                {URL_MAP[activeTab]}
              </div>
            </div>
            <div style={{ width: '60px', flexShrink: 0 }} />
          </div>

          {/* Content */}
          <div>
            {activeTab === 'ai-review'     && <AiReviewMockup />}
            {activeTab === 'vault-columns' && <VaultColumnsMockup />}
            {activeTab === 'signing-audit' && <SigningAuditMockup />}
            {activeTab === 'ben-voice'     && <BenVoiceMockup />}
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
      </div>
    </section>
  );
}
