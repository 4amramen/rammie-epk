import { content } from '@/data/content';
import { FaExternalLinkAlt } from 'react-icons/fa';

export default function PhotosToolkit() {
  return (
    <section id="photos" className="py-12 px-4">
      <h2 className="text-2xl font-bold mb-6">Photos &amp; Toolkit</h2>
      <a
        href={content.pressKit.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-navy-800 hover:bg-navy-700 transition rounded-lg p-6 text-center"
      >
        <span className="text-white font-medium">
          {content.pressKit.label} <FaExternalLinkAlt className="inline ml-2" />
        </span>
      </a>
    </section>
  );
}
