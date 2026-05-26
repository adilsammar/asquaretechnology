import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const pillars = [
  {
    num: '01',
    title: 'Reliable Infrastructure',
    description: 'Enterprise-grade hardware with redundant architectures. Operational continuity even under adverse conditions.',
    points: ['Redundant failover paths', '99.9% uptime SLA'],
  },
  {
    num: '02',
    title: 'Secure by Design',
    description: 'Security baked into every layer — from network segmentation to biometric access, your environment stays protected.',
    points: ['Zero-trust architecture', 'Regular security audits'],
  },
  {
    num: '03',
    title: 'Scalable Solutions',
    description: 'Infrastructure that grows with you — from 10 to 10,000 endpoints, designed to expand without a rebuild.',
    points: ['Modular system design', 'Cloud-ready deployments'],
  },
  {
    num: '04',
    title: 'Modern Technology',
    description: 'We deploy current-generation hardware. Wi-Fi 6E, AI-driven analytics, and cloud-managed infrastructure as standard.',
    points: ['Wi-Fi 6E certified', 'AI-powered analytics'],
  },
  {
    num: '05',
    title: 'Technical Support',
    description: 'A dedicated team available around the clock. Rapid response, proactive monitoring and system optimisation.',
    points: ['24/7 NOC coverage', '<15 min response SLA'],
  },
];

export default function WhyUsSection() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true });

  return (
    <section id="why-us" className="section-alt" style={{ padding: '88px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div ref={headerRef}>
          <motion.div className="section-label" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <div className="section-label-line" /><span className="section-label-text">Why Choose Us</span>
          </motion.div>
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
            Built for the <em>Long Haul</em>
          </motion.h2>
          <motion.p className="section-sub" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            Infrastructure engineered with future growth, security, and operational simplicity in mind.
          </motion.p>
        </div>

        {/* 3-column grid: 5 pillar cards + 1 blue CTA tile */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="why-responsive-grid">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                padding: 28, border: '1.5px solid var(--border)',
                borderRadius: 12, background: 'white',
              }}
            >
              <div style={{
                fontFamily: 'Manrope, sans-serif', fontSize: 48, fontWeight: 800,
                color: 'var(--blue-md)', lineHeight: 1, marginBottom: 16, letterSpacing: '-2px',
              }}>
                {pillar.num}
              </div>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>
                {pillar.title}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--sub)', lineHeight: 1.6, marginBottom: 16 }}>
                {pillar.description}
              </p>
              {pillar.points.map(point => (
                <div key={point} style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                  <CheckCircle size={13} strokeWidth={2.5} style={{ color: 'var(--blue)', flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: 'var(--sub)', fontWeight: 500 }}>{point}</span>
                </div>
              ))}
            </motion.div>
          ))}

          {/* CTA tile */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 + pillars.length * 0.08 }}
            style={{
              padding: 28, borderRadius: 12, background: 'var(--blue)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 48, fontWeight: 800, color: 'rgba(255,255,255,0.2)', lineHeight: 1, marginBottom: 16, letterSpacing: '-2px' }}>→</div>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 16, fontWeight: 700, color: 'white', marginBottom: 10 }}>Ready to get started?</h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>
                Let's build the right infrastructure for your business or home. Get in touch today.
              </p>
            </div>
            <a
              href="#contact"
              style={{
                marginTop: 24, display: 'inline-block',
                background: 'white', color: 'var(--blue)',
                fontFamily: 'Manrope, sans-serif', fontSize: 13, fontWeight: 700,
                padding: '11px 20px', borderRadius: 8, textDecoration: 'none',
              }}
            >
              Contact Us →
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .why-responsive-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px)  { .why-responsive-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { #why-us { padding: 64px 24px !important; } }
      `}</style>
    </section>
  );
}
