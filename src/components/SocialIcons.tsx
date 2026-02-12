import { FaInstagram, FaSoundcloud, FaTiktok, FaYoutube } from "react-icons/fa";
import { content, SocialLink } from "@/data/content";

const iconMap: Record<SocialLink["platform"], React.ComponentType<{ size: number }>> = {
  instagram: FaInstagram,
  soundcloud: FaSoundcloud,
  tiktok: FaTiktok,
  youtube: FaYoutube,
};

export default function SocialIcons() {
  return (
    <div className="flex flex-row gap-5">
      {content.socials.map((social) => {
        const Icon = iconMap[social.platform];
        return (
          <a
            key={social.platform}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="text-white opacity-70 hover:opacity-100 transition"
          >
            <Icon size={24} />
          </a>
        );
      })}
    </div>
  );
}
