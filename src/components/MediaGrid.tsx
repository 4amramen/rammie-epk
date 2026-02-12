import { content } from '@/data/content';
import MediaCard from './MediaCard';

export default function MediaGrid() {
  return (
    <section id="media" className="py-12 px-4">
      <h2 className="text-2xl font-bold mb-8">Mixes, Videos & Moments</h2>
      <div className="space-y-10">
        {content.media.map((item, index) => (
          <MediaCard key={index} item={item} />
        ))}
      </div>
    </section>
  );
}
