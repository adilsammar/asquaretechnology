import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Network, Settings, Home, LifeBuoy, Radio, HardDrive, Camera, Lock } from 'lucide-react';

const services = [
  {
    Icon: Network,
    title: 'Computer Networking',
    description: 'Enterprise LAN/WAN design, structured cabling, VLAN segmentation and high-performance routing protocols.',
  },
  {
    Icon: Settings,
    title: 'IT Consulting',
    description: 'Strategic technology advisory, infrastructure audits, and digital transformation roadmaps for your business.',
  },
  {
    Icon: Home,
    title: 'Home Networking',
    description: 'Whole-home Wi-Fi 6 mesh coverage, smart device integration and parental controls for connected households.',
  },
  {
    Icon: LifeBuoy,
    title: 'Network Support',
    description: '24/7 proactive network monitoring, rapid incident response and fully managed NOC services.',
  },
  {
    Icon: Radio,
    title: 'Telecommunications',
    description: 'VoIP systems, PBX configuration, SIP trunking, and unified communications for modern teams.',
  },
  {
    Icon: HardDrive,
    title: 'Backup & Recovery',
    description: 'Automated backup pipelines, disaster recovery planning, and offsite cloud replication for critical data.',
  },
  {
    Icon: Camera,
    title: 'CCTV Surveillance',
    description: '4K IP camera systems with AI motion detection and centralized NVR management for complete site coverage.',
  },
  {
    Icon: Lock,
    title: 'Smart Access Control',
    description: 'Biometric locks, RFID access, and cloud-managed entry systems with full audit logging for any facility.',
  },
];

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { Icon, title, description } = service;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="card-hover"
        style={{
          background: 'white',
          border: '1.5px solid var(--border)',
          borderRadius: 12,
          padding: 24,
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'default',
        }}
        onMouseEnter={e => {
          e.currentTarget.querySelector('.top-bar').style.transform = 'scaleX(1)';
        }}
        onMouseLeave={e => {
          e.currentTarget.querySelector('.top-bar').style.transform = 'scaleX(0)';
        }}
      >
        {/* Top border reveal */}
        <div
          className="top-bar"
          style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 3,
            background: 'var(--blue)',
            transform: 'scaleX(0)', transformOrigin: 'left',
            transition: 'transform 0.3s ease',
          }}
        />

        {/* Icon */}
        <div
          className="icon-tile"
          style={{ width: 44, height: 44, marginBottom: 16 }}
        >
          <Icon size={20} strokeWidth={1.8} style={{ color: 'var(--blue)' }} />
        </div>

        <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 8, letterSpacing: '-0.2px' }}>
          {title}
        </h3>
        <p style={{ fontSize: 13, color: 'var(--sub)', lineHeight: 1.55 }}>
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true });

  return (
    <section id="services" className="section-alt" style={{ padding: '88px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div ref={headerRef}>
          <motion.div
            className="section-label"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="section-label-line" />
            <span className="section-label-text">What We Offer</span>
          </motion.div>

          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Services & <em>Solutions</em>
          </motion.h2>

          <motion.p
            className="section-sub"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From enterprise networking infrastructure to smart security systems —
            comprehensive solutions built for reliability and scale.
          </motion.p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
        }}
          className="services-responsive-grid"
        >
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .services-responsive-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px)  { .services-responsive-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { #services { padding: 64px 24px !important; } }
      `}</style>
    </section>
  );
}
