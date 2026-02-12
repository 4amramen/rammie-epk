import { content } from '@/data/content';
import { FaExternalLinkAlt } from 'react-icons/fa';

export default function PhotosToolkit() {
  return (
    <section id="photos" className="py-6">
      <h2 className="text-2xl font-semibold mb-4" style={{ letterSpacing: '-0.25px', lineHeight: '30px' }}>Photos &amp; Toolkit</h2>
      <a
        href={content.pressKit.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-navy-800/50 hover:bg-navy-700/50 transition rounded-xl p-5 text-center"
      >
        <span className="text-base text-white font-medium">
          {content.pressKit.label} <FaExternalLinkAlt className="inline ml-2" />
        </span>
      </a>
    </section>
  );
}
