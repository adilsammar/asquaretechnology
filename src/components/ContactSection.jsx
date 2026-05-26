import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

function InstagramIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const contactItems = [
  { Icon: Phone,         label: 'Phone',     value: '+971 588 832 782',      href: 'tel:+971588832782' },
  { Icon: InstagramIcon, label: 'Instagram', value: '@asquare.technologies',  href: 'https://instagram.com/asquare.technologies' },
  { Icon: Globe,         label: 'Website',   value: 'asquaretechnologies.ae', href: 'https://asquaretechnologies.ae/' },
  { Icon: MapPin,        label: 'Location',  value: 'Dubai, UAE',             href: null },
];

function ContactInfo({ inView }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {contactItems.map(({ Icon, label, value, href }, i) => {
        const inner = (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: 16, border: '1.5px solid var(--border)',
              borderRadius: 10, background: 'white',
              transition: 'border-color 0.2s', cursor: href ? 'pointer' : 'default',
            }}
            onMouseEnter={e => { if (href) e.currentTarget.style.borderColor = 'var(--blue-md)'; }}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div className="icon-tile" style={{ width: 38, height: 38, flexShrink: 0 }}>
              <Icon size={16} style={{ color: 'var(--blue)' }} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--light)', fontWeight: 500, marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{value}</div>
            </div>
          </motion.div>
        );
        return href
          ? <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{ textDecoration: 'none' }}>{inner}</a>
          : <div key={label}>{inner}</div>;
      })}
    </div>
  );
}

function ContactForm({ inView }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  const inputStyle = {
    width: '100%', background: 'var(--off)',
    border: '1.5px solid var(--border)', borderRadius: 8,
    padding: '11px 14px', fontSize: 14,
    fontFamily: 'DM Sans, sans-serif', color: 'var(--text)',
    outline: 'none', resize: 'none', transition: 'border-color 0.2s, background 0.2s',
  };
  const onFocus = e => { e.target.style.borderColor = 'var(--blue)'; e.target.style.background = 'white'; };
  const onBlur  = e => { e.target.style.borderColor = 'var(--border)'; e.target.style.background = 'var(--off)'; };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: 0.3 }}
      style={{
        background: 'white', border: '1.5px solid var(--border)',
        borderRadius: 16, padding: 32, position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Top accent line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, transparent, var(--blue), transparent)' }} />

      {submitted ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 0', textAlign: 'center' }}>
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{ width: 64, height: 64, borderRadius: '50%', background: '#F0FDF4', border: '1.5px solid #BBF7D0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}
          >
            <CheckCircle size={28} strokeWidth={1.5} style={{ color: '#16A34A' }} />
          </motion.div>
          <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Message Sent</h3>
          <p style={{ fontSize: 14, color: 'var(--sub)' }}>We'll respond within 24 hours. Our team is ready.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--sub)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Full Name</label>
              <input name="name" type="text" required placeholder="Your name" value={form.name} onChange={handleChange} style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--sub)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Email Address</label>
              <input name="email" type="email" required placeholder="you@company.com" value={form.email} onChange={handleChange} style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--sub)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Subject</label>
            <input name="subject" type="text" required placeholder="Project inquiry, support, consultation..." value={form.subject} onChange={handleChange} style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--sub)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Message</label>
            <textarea name="message" required rows={4} placeholder="Describe your infrastructure needs..." value={form.message} onChange={handleChange} style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: '100%', padding: 14, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, border: 'none', opacity: loading ? 0.7 : 1 }}
          >
            {loading
              ? <><div style={{ width: 16, height: 16, border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> Sending…</>
              : <>Send Message <Send size={14} strokeWidth={2} /></>
            }
          </button>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </form>
      )}
    </motion.div>
  );
}

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="contact" className="section-alt" style={{ padding: '88px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div ref={ref}>
          <motion.div className="section-label" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <div className="section-label-line" /><span className="section-label-text">Get In Touch</span>
          </motion.div>
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
            Ready to Build Your<br /><em>Infrastructure?</em>
          </motion.h2>
          <motion.p className="section-sub" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            Reach out to discuss your project. Our specialists will design a solution tailored to your needs.
          </motion.p>
        </div>

        {/* Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 48 }} className="contact-responsive">
          <ContactInfo inView={inView} />
          <ContactForm inView={inView} />
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .contact-responsive { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { #contact { padding: 64px 24px !important; } }
      `}</style>
    </section>
  );
}
