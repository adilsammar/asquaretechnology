import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const metrics = [
  { val: '200+', label: 'Infrastructure Projects' },
  { val: '12+',  label: 'Years Experience' },
  { val: '500+', label: 'Satisfied Clients' },
  { val: '24/7', label: 'Active Monitoring' },
];

const partners = ['Cisco', 'Ubiquiti', 'Hikvision', 'Dahua', 'Mikrotik', 'Axis', 'Honeywell', 'Suprema'];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="about" className="section-white" style={{ padding: '88px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }} className="about-responsive">

          {/* Left */}
          <div ref={ref}>
            <motion.div className="section-label" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
              <div className="section-label-line" /><span className="section-label-text">About Us</span>
            </motion.div>

            <motion.h2 className="section-title" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
              Simplifying Technology.<br /><em>Securing the Future.</em>
            </motion.h2>

            <motion.p
              style={{ fontSize: 16, color: 'var(--sub)', lineHeight: 1.7, marginBottom: 16 }}
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}
            >
              At Asquare Technologies, we deliver modern IT infrastructure, networking, and security
              solutions designed for reliability, scalability, and operational efficiency.
            </motion.p>

            {/* Block quote */}
            <motion.div
              style={{ borderLeft: '3px solid var(--blue)', paddingLeft: 20, margin: '24px 0' }}
              initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }}
            >
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: 16, fontWeight: 500, color: 'var(--text)', lineHeight: 1.65, fontStyle: 'italic' }}>
                "From enterprise networking and surveillance to remote monitoring and backup — our goal
                is to simplify technology and help businesses build secure, connected environments."
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.4 }}>
              <a
                href="#contact"
                className="btn-primary"
                style={{ fontSize: 14, padding: '13px 24px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
              >
                Start a Project →
              </a>
            </motion.div>
          </div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* 2×2 metric grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              {metrics.map(m => (
                <div
                  key={m.label}
                  style={{ padding: 20, border: '1.5px solid var(--border)', borderRadius: 12, background: 'white' }}
                >
                  <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 32, fontWeight: 800, color: 'var(--blue)', letterSpacing: '-1px' }}>
                    {m.val}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--sub)', marginTop: 4 }}>{m.label}</div>
                </div>
              ))}
            </div>

            {/* Partners strip */}
            <div style={{ padding: 16, border: '1.5px solid var(--border)', borderRadius: 12, background: 'white' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--light)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 10 }}>
                Certified Partners
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {partners.map(p => (
                  <span
                    key={p}
                    style={{
                      fontSize: 12, fontWeight: 600, color: 'var(--sub)',
                      padding: '5px 12px', background: 'var(--off)',
                      border: '1px solid var(--border)', borderRadius: 100,
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .about-responsive { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { #about { padding: 64px 24px !important; } }
      `}</style>
    </section>
  );
}
