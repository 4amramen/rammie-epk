import { MediaItem } from '@/data/content';
import { FaTiktok } from 'react-icons/fa';

interface MediaCardProps {
  item: MediaItem;
}

export default function MediaCard({ item }: MediaCardProps) {
  return (
    <div className="mb-2">
      <h3 className="text-lg font-semibold mb-3">{item.sectionTitle}</h3>
      {item.type === 'youtube' && item.youtubeId ? (
        <div className="video-container">
          <iframe
            src={`https://www.youtube.com/embed/${item.youtubeId}`}
            title={item.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : item.type === 'tiktok' && item.tiktokUrl ? (
        <a
          href={item.tiktokUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-navy-800 rounded-lg p-4 hover:bg-navy-700 transition cursor-pointer"
        >
          <p className="mb-3">{item.title}</p>
          <span className="inline-flex items-center gap-2 text-sm text-gray-300">
            <FaTiktok />
            Watch on TikTok
          </span>
        </a>
      ) : null}
    </div>
  );
}
