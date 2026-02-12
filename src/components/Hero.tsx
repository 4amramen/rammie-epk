import Image from "next/image";
import SocialIcons from "@/components/SocialIcons";
import { content } from "@/data/content";

export default function Hero() {
  return (
    <section className="flex flex-col items-center pt-12 pb-8 px-4 gap-6">
      <Image
        src={content.hero.profileImage}
        alt="RAMMIE"
        width={160}
        height={160}
        className="rounded-full object-cover border-2 border-white/20"
      />
      <Image
        src={content.hero.logoImage}
        alt="RAMMIE logo"
        width={200}
        height={0}
        className="h-auto"
      />
      <SocialIcons />
    </section>
  );
}
