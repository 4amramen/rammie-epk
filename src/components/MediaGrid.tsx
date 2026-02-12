import { content } from '@/data/content';
import MediaCard from './MediaCard';

export default function MediaGrid() {
  return (
    <section id="media" className="py-6">
      <h2 className="text-2xl font-semibold mb-6" style={{ letterSpacing: '-0.25px', lineHeight: '30px' }}>Mixes, Videos &amp; Moments</h2>
      <div className="space-y-8">
        {content.media.map((item, index) => (
          <MediaCard key={index} item={item} />
        ))}
      </div>
    </section>
  );
}
