import { Globe, Phone, ExternalLink } from 'lucide-react';

function InstagramIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const footerLinks = {
  Services: ['Computer Networking', 'IT Consulting', 'Home Networking', 'Network Support', 'Telecommunications'],
  Security: ['CCTV Surveillance', 'Smart Access Control', 'Biometric Systems', 'Remote Monitoring', 'AI Motion Detection'],
  Company:  ['About Us', 'Why Choose Us', 'Contact', '+971 588 832 782', 'asquaretechnologies.ae'],
};

const socials = [
  { Icon: InstagramIcon, href: 'https://instagram.com/asquare.technologies', label: 'Instagram' },
  { Icon: Globe,         href: 'https://asquaretechnologies.ae/',             label: 'Website' },
  { Icon: Phone,         href: 'tel:+971588832782',                           label: 'Phone' },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', color: 'white', padding: '56px 48px 32px', position: 'relative' }}>
      {/* Top accent line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.6) 50%, transparent 100%)' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }} className="footer-responsive-grid">
          {/* Brand column */}
          <div>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, background: 'var(--blue)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
                  <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" />
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 15, color: 'white', letterSpacing: '-0.3px' }}>Asquare Technologies</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>Dubai, UAE</div>
              </div>
            </div>

            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, marginBottom: 20, maxWidth: 260 }}>
              Modern IT infrastructure, networking, and security solutions for secure, scalable, and connected environments.
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: 10 }}>
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    width: 36, height: 36,
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)',
                    textDecoration: 'none',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(37,99,235,0.3)'; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>

            {/* Contact quick links */}
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <a href="tel:+971588832782" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.35)', textDecoration: 'none', fontSize: 12, transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}>
                <Phone size={12} strokeWidth={1.5} /> +971 588 832 782
              </a>
              <a href="https://asquaretechnologies.ae/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.35)', textDecoration: 'none', fontSize: 12, transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}>
                <ExternalLink size={12} strokeWidth={1.5} /> asquaretechnologies.ae
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([cat, links]) => (
            <div key={cat}>
              <h4 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 16 }}>
                {cat}
              </h4>
              {links.map(link => (
                <a
                  key={link}
                  href={cat === 'Company' && link.startsWith('+') ? 'tel:+971588832782' : cat === 'Company' && link.includes('.ae') ? 'https://asquaretechnologies.ae/' : '#services'}
                  style={{ display: 'block', fontSize: 14, color: 'rgba(255,255,255,0.55)', textDecoration: 'none', marginBottom: 10, transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'white'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="status-dot-green" />
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>All Systems Operational</span>
          </div>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
            © {new Date().getFullYear()} Asquare Technologies. All rights reserved.
          </span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.2)' }}>Dubai, United Arab Emirates</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .footer-responsive-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 640px)  { .footer-responsive-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { footer { padding: 48px 24px 28px !important; } }
      `}</style>
    </footer>
  );
}
