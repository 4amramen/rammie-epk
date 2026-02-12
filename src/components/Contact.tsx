import { content } from '@/data/content';
import { FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  return (
    <section id="contact" className="py-6">
      <h2 className="text-2xl font-semibold mb-4" style={{ letterSpacing: '-0.25px', lineHeight: '30px' }}>Contact</h2>
      <a
        href={`mailto:${content.contact.email}`}
        className="block bg-navy-800/50 rounded-xl p-5 hover:bg-navy-700/50 transition"
      >
        <h3 className="text-base font-semibold mb-1">{content.contact.heading}</h3>
        <p className="text-sm text-white/70 mb-3">{content.contact.subtitle}</p>
        <span className="inline-flex items-center gap-2 text-sm text-white px-3 py-1.5 rounded-full border border-white hover:bg-white/10 transition">
          <FaEnvelope />
          {content.contact.buttonText}
        </span>
      </a>
    </section>
  );
}
