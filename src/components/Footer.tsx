import { content } from '@/data/content';

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-white/10">
      <p className="text-center text-white/40 text-xs">{content.footer.text}</p>
    </footer>
  );
}
