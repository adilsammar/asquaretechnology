import { motion } from 'framer-motion';
import NetworkTopology from './NetworkTopology';

const stats = [
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '200+',  label: 'Projects' },
  { value: '24/7',  label: 'Support' },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        background: 'var(--white)',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '88vh',
        display: 'grid',
        gridTemplateColumns: '1fr 480px',
        gap: 48,
        alignItems: 'center',
        padding: '80px 48px 64px',
      }}
      className="flex-col lg:grid"
    >
      {/* Grid overlay */}
      <div className="bg-hero-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Radial highlight */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(37,99,235,0.04) 0%, transparent 70%)',
      }} />

      {/* Left: Text */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 24 }}
        >
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'var(--blue-lt)', border: '1px solid var(--blue-md)',
            borderRadius: 100, padding: '6px 14px',
            fontSize: 12, fontWeight: 600, color: 'var(--blue)',
          }}>
            <span className="status-dot animate-blink" />
            Infrastructure Online — Dubai, UAE
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
            color: 'var(--text)',
            marginBottom: 20,
          }}
        >
          Your infrastructure.<br />
          <em style={{ fontStyle: 'normal', color: 'var(--blue)' }}>Built to last.</em>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          style={{ fontSize: 17, color: 'var(--sub)', lineHeight: 1.65, maxWidth: 480, marginBottom: 36 }}
        >
          Modern networking, CCTV surveillance, smart access control, and enterprise IT
          solutions — designed for secure, scalable environments.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 52 }}
        >
          <a
            href="#services"
            className="btn-primary"
            style={{ fontSize: 14, padding: '14px 28px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            Explore Services <span>→</span>
          </a>
          <a
            href="#contact"
            className="btn-secondary"
            style={{ fontSize: 14, padding: '14px 28px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            Contact Us
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          style={{ display: 'flex', gap: 0, paddingTop: 24, borderTop: '1px solid var(--border)' }}
        >
          {stats.map((stat, i) => (
            <div key={stat.label} style={{ display: 'flex', alignItems: 'center' }}>
              {i > 0 && <div style={{ width: 1, height: 40, background: 'var(--border)', margin: '0 28px' }} />}
              <div>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 26, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.5px' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 12, color: 'var(--light)', fontWeight: 500, marginTop: 2 }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right: Network topology card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:block"
        style={{ position: 'relative', zIndex: 1 }}
      >
        {/* Main card */}
        <div
          className="animate-float"
          style={{
            background: 'var(--white)',
            border: '1.5px solid var(--border)',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 8px 48px rgba(37,99,235,0.08), 0 2px 8px rgba(0,0,0,0.04)',
          }}
        >
          {/* Card header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 16px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--off)',
          }}>
            <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: 11, fontWeight: 700, color: 'var(--sub)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              Live Network Topology
            </span>
            <span style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 10, fontWeight: 600, color: '#16A34A',
              background: '#F0FDF4', border: '1px solid #BBF7D0',
              borderRadius: 100, padding: '3px 9px',
            }}>
              <span className="status-dot-green" style={{ width: 5, height: 5 }} />
              All systems online
            </span>
          </div>

          {/* Topology canvas */}
          <div style={{ height: 340, padding: 8 }}>
            <NetworkTopology />
          </div>
        </div>

        {/* Floating badge — top right */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: -16, right: -16,
            background: 'white', border: '1.5px solid var(--border)',
            borderRadius: 10, padding: '10px 14px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          }}
        >
          <div style={{ fontSize: 10, color: 'var(--light)', fontWeight: 500, marginBottom: 2 }}>Active Nodes</div>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--blue)' }}>16</div>
        </motion.div>

        {/* Floating badge — bottom left */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          style={{
            position: 'absolute', bottom: -12, left: -16,
            background: 'white', border: '1.5px solid var(--border)',
            borderRadius: 10, padding: '10px 14px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          }}
        >
          <div style={{ fontSize: 10, color: 'var(--light)', fontWeight: 500, marginBottom: 2 }}>Data Flow</div>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 13, fontWeight: 700, color: '#16A34A' }}>LIVE ●</div>
        </motion.div>
      </motion.div>

      {/* Responsive: stack on mobile */}
      <style>{`
        @media (max-width: 1024px) {
          #hero {
            grid-template-columns: 1fr !important;
            padding: 100px 24px 64px !important;
          }
        }
      `}</style>
    </section>
  );
}
