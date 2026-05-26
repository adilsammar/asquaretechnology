import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Camera, Eye, Lock, Fingerprint, Shield, Cpu } from 'lucide-react';

const features = [
  {
    Icon: Camera,
    title: 'IP CCTV — 4K Ultra HD',
    description: 'Full-site coverage with night vision, wide-angle lenses, and 30-day cloud NVR retention.',
  },
  {
    Icon: Eye,
    title: 'Remote Monitoring — 24/7',
    description: 'Live feeds, instant alerts, and incident logging from a centralized operations centre.',
  },
  {
    Icon: Lock,
    title: 'Smart Locks — IoT Enabled',
    description: 'Cloud-managed electronic locks with remote control, access scheduling, and tamper detection.',
  },
  {
    Icon: Fingerprint,
    title: 'Biometric Access — Multi-Factor',
    description: 'Fingerprint, facial recognition, and iris scan with sub-second authentication.',
  },
];

const orbitNodes = [
  { Icon: Camera,      angle: 0,   label: 'CCTV'     },
  { Icon: Eye,         angle: 72,  label: 'Monitor'   },
  { Icon: Lock,        angle: 144, label: 'Lock'      },
  { Icon: Fingerprint, angle: 216, label: 'Biometric' },
  { Icon: Cpu,         angle: 288, label: 'AI'        },
];

function OrbitDiagram() {
  return (
    <div style={{
      background: 'white', border: '1.5px solid var(--border)',
      borderRadius: 16, padding: 32,
      boxShadow: '0 8px 48px rgba(37,99,235,0.06)',
    }}>
      <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 11, fontWeight: 700, color: 'var(--sub)', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 24 }}>
        Security Control Centre
      </div>

      {/* Orbit rings */}
      <div style={{ position: 'relative', width: 260, height: 260, margin: '0 auto 24px' }}>
        {/* Outer ring */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: 230, height: 230, marginLeft: -115, marginTop: -115, borderRadius: '50%', border: '1px solid var(--border)' }} />
        {/* Middle dashed ring */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: 150, height: 150, marginLeft: -75, marginTop: -75, borderRadius: '50%', border: '1px dashed var(--blue-md)', animation: 'spinDiagram 20s linear infinite' }} />
        {/* Inner ring */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: 80, height: 80, marginLeft: -40, marginTop: -40, borderRadius: '50%', border: '1px solid var(--blue-md)', background: 'var(--blue-lt)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Shield size={28} strokeWidth={1.5} style={{ color: 'var(--blue)' }} />
        </div>

        {/* Orbit nodes */}
        {orbitNodes.map(({ Icon, angle, label }) => {
          const rad = (angle * Math.PI) / 180;
          const r = 95; // pixels from center (container is 260px, center at 130,130)
          const xPx = 130 + r * Math.cos(rad);
          const yPx = 130 + r * Math.sin(rad);
          return (
            <div
              key={label}
              style={{
                position: 'absolute',
                left: xPx, top: yPx,
                transform: 'translate(-50%, -50%)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'white', border: '1.5px solid var(--border)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={15} strokeWidth={1.8} style={{ color: 'var(--blue)' }} />
              </div>
              <span style={{ fontSize: 9, fontWeight: 600, color: 'var(--light)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { val: '4K', lbl: 'Resolution' },
          { val: '99.9%', lbl: 'Uptime' },
          { val: '<30s', lbl: 'Alert Time' },
        ].map(m => (
          <div key={m.lbl} style={{ textAlign: 'center', padding: '12px 8px', background: 'var(--off)', borderRadius: 8 }}>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--blue)' }}>{m.val}</div>
            <div style={{ fontSize: 11, color: 'var(--light)', marginTop: 2 }}>{m.lbl}</div>
          </div>
        ))}
      </div>

      <style>{`@keyframes spinDiagram { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }`}</style>
    </div>
  );
}

export default function SecuritySection() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true });

  return (
    <section id="security" className="section-white" style={{ padding: '88px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}
          className="security-responsive">

          {/* Left */}
          <div ref={headerRef}>
            <motion.div className="section-label" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
              <div className="section-label-line" /><span className="section-label-text">Security Infrastructure</span>
            </motion.div>

            <motion.h2 className="section-title" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
              Complete Physical<br /><em>Security Ecosystem</em>
            </motion.h2>

            <motion.p style={{ fontSize: 16, color: 'var(--sub)', lineHeight: 1.65, marginBottom: 32 }} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
              Layered physical security that communicates, responds, and protects around the clock.
            </motion.p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {features.map(({ Icon, title, description }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 16,
                    padding: 20, border: '1.5px solid var(--border)',
                    borderRadius: 12, background: 'white',
                    transition: 'border-color 0.2s',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--blue-md)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <div className="icon-tile" style={{ width: 40, height: 40, flexShrink: 0 }}>
                    <Icon size={18} strokeWidth={1.8} style={{ color: 'var(--blue)' }} />
                  </div>
                  <div>
                    <h4 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{title}</h4>
                    <p style={{ fontSize: 13, color: 'var(--sub)', lineHeight: 1.5 }}>{description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Orbit diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <OrbitDiagram />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .security-responsive { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { #security { padding: 64px 24px !important; } }
      `}</style>
    </section>
  );
}
