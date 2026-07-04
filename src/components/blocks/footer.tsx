"use client";
const PRODUCT_LINKS = ['Drafting', 'AI review', 'Redlining', 'Vault', 'Signing'];
const PLATFORM_LINKS = ['Ben copilot', 'Living contracts', 'Security', 'Lifecycle'];
const COMPANY_LINKS = ['About', 'Careers', 'Contact', 'Request access'];

export function Footer() {
  return (
    <footer style={{ background: '#0a0a0c', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-6xl mx-auto px-4 py-20">

        {/* Top grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', gap: '48px', marginBottom: '64px' }}>

          {/* Brand */}
          <div>
            {/* Logo mark */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span style={{ fontSize: '18px', fontWeight: 700, color: '#fff', letterSpacing: '-0.01em' }}>Primux</span>
            </div>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, maxWidth: '240px' }}>
              The first light of every contract. A unified contract-lifecycle platform for in-house counsel and small legal teams.
            </p>
          </div>

          {/* Product */}
          <div>
            <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.35)', marginBottom: '20px', textTransform: 'uppercase' }}>
              Product
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {PRODUCT_LINKS.map(link => (
                <li key={link}>
                  <a href="#" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.35)', marginBottom: '20px', textTransform: 'uppercase' }}>
              Platform
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {PLATFORM_LINKS.map(link => (
                <li key={link}>
                  <a href="#" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.35)', marginBottom: '20px', textTransform: 'uppercase' }}>
              Company
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {COMPANY_LINKS.map(link => (
                <li key={link}>
                  <a href="#" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>
            © 2026 Primux. All rights reserved.
          </p>
          <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase' }}>
            Drafting · Review · Signing · Renewal
          </p>
        </div>

      </div>
    </footer>
  );
}
