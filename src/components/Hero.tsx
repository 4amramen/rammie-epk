import Image from "next/image";
import SocialIcons from "@/components/SocialIcons";
import { content } from "@/data/content";

export default function Hero() {
  return (
    <section className="flex flex-col items-center pt-12 pb-4 px-4 gap-4">
      <Image
        src={content.hero.profileImage}
        alt="RAMMIE"
        width={200}
        height={200}
        className="rounded-full object-cover"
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
