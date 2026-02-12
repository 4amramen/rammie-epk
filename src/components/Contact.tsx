import { content } from '@/data/content';
import { FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  return (
    <section id="contact" className="py-12 px-4">
      <h2 className="text-2xl font-bold mb-2">{content.contact.heading}</h2>
      <p className="text-white/70 mb-6">{content.contact.subtitle}</p>
      <a
        href={`mailto:${content.contact.email}`}
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 transition text-white px-6 py-3 rounded-full font-medium"
      >
        <FaEnvelope />
        {content.contact.buttonText}
      </a>
    </section>
  );
}
