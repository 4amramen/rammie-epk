export interface SocialLink {
  platform: "instagram" | "soundcloud" | "tiktok" | "youtube";
  url: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface MediaItem {
  type: "youtube" | "tiktok";
  sectionTitle: string;
  title: string;
  youtubeId?: string;
  tiktokUrl?: string;
}

export interface Achievement {
  text: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    ogImage: string;
  };
  hero: {
    profileImage: string;
    logoImage: string;
  };
  socials: SocialLink[];
  navigation: NavItem[];
  bio: string;
  media: MediaItem[];
  pressKit: {
    url: string;
    label: string;
  };
  achievements: Achievement[];
  contact: {
    email: string;
    heading: string;
    subtitle: string;
    buttonText: string;
  };
  footer: {
    text: string;
  };
}

export const content: SiteContent = {
  meta: {
    title: "RAMMIE | DJ, Producer & Cultural Connector",
    description:
      "Official EPK for RAMMIE - Global DJ, producer, and cultural connector. Viral sets reaching millions. Book RAMMIE for your next event.",
    ogImage: "/images/og-image.svg",
  },
  hero: {
    profileImage: "/images/rammie-profile.svg",
    logoImage: "/images/rammie-logo.svg",
  },
  socials: [
    {
      platform: "instagram",
      url: "https://www.instagram.com/rammie.mp3/",
      label: "Instagram",
    },
    {
      platform: "soundcloud",
      url: "https://soundcloud.com/rammiemusic",
      label: "SoundCloud",
    },
    {
      platform: "tiktok",
      url: "https://www.tiktok.com/@rammie.mp3",
      label: "TikTok",
    },
    {
      platform: "youtube",
      url: "https://www.youtube.com/@rammiemp3",
      label: "YouTube",
    },
  ],
  navigation: [
    { label: "About", href: "#about" },
    { label: "Mixes, Videos & Moments", href: "#media" },
    { label: "Photos & Toolkit", href: "#photos" },
    { label: "Recent Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ],
  bio: "Rammie is a global DJ, producer, and cultural connector whose viral sets have reached millions across YouTube, TikTok, and Instagram. Raised in New Jersey to Indo-Caribbean and African-American parents, he grew up immersed in rhythm \u2014 studying conga, djembe, and tassa, an Indian drum, under master drummers from Ivory Coast and Jamaica. That early percussion training, combined with a deep love for hip-hop and Jersey Club, shaped the pulse and movement at the core of his sound. His sets blend Caribbean music, chutney, Afrobeats, Arabic and Persian grooves, Jersey Club, Hip-Hop, and both Afro and NY house \u2014 remixing and reimagining global genres through a personal, diasporic lens. Rammie is also the founder of Come Spin!, a DJ education platform that hosts beginner-friendly workshops and open spins in cities around the world, creating space for new artists to learn, play, and build community through music.",
  media: [
    {
      type: "youtube",
      sectionTitle: "Playgrnd Set (Over 1 Mil Views)",
      title:
        "DANCEHALL, JERSEY CLUB, AMAPIANO (VYBZ KARTEL, LILWAYNE, REMA, SHENSEEA) | PLAYGRND SERIES | RAMMIE",
      youtubeId: "PPn9d7rgAYg",
    },
    {
      type: "tiktok",
      sectionTitle: "Rammie Playing Guyanese Music",
      title:
        "Can never get enough of this classic by @Ravi B! Drop your flags if you love chutney!",
      tiktokUrl: "https://www.tiktok.com/@rammie.mp3",
    },
    {
      type: "tiktok",
      sectionTitle: "Rammie Playing Jersey Club",
      title: "Everybody went wild for this track",
      tiktokUrl: "https://www.tiktok.com/@rammie.mp3",
    },
    {
      type: "youtube",
      sectionTitle: "Club & Edits Set (>500k Views)",
      title:
        "PLAYGRND SERIES | RAMMIE | HIPHOP, DANCEHALL, THROWBACKS & CLUB MASH-UPS",
      youtubeId: "7apDVjAEjjs",
    },
    {
      type: "youtube",
      sectionTitle: "Coffee Shop Set",
      title:
        "NEMESIS RADIO | RAMMIE | HIP-HOP, HOUSE, NEO-SOUL, REGGAE, CALYPSO, AFRO, EDITS & MORE",
      youtubeId: "QIS2mgZYeJY",
    },
    {
      type: "youtube",
      sectionTitle: "Afrobeats & Afrohouse Set",
      title:
        "Rammie | Up. Records Live | Afrobeats, Global Sounds, House, Edits, Remixes",
      youtubeId: "BNfqjr371e8",
    },
    {
      type: "youtube",
      sectionTitle: "UKG & Afro Set",
      title: "Prophet Magazine | RAMMIE x #sofasounds",
      youtubeId: "whbN-3Uq_Lw",
    },
  ],
  pressKit: {
    url: "https://drive.google.com/drive/folders/1xWgH6o-Zrg1b1UMWHWsIQ4WD5ARCYAlR?usp=sharing",
    label: "Photos & Press Toolkit",
  },
  achievements: [
    { text: "Opened for DJ Lag, pioneer of Gqom (2025)" },
    { text: "Got 250K+ plays on SoundCloud over the past year" },
    {
      text: "2 viral YouTube DJ sets on Playgrnd, each with ~500K views",
    },
    {
      text: "Opened for Jarreau Vandal (Soulection) at Fortune Sound Club",
    },
    { text: "Opened for Soulection (Andre Power & Sasha Marie)" },
    { text: "Opened for Changing Currents at Fortune Sound Club" },
    {
      text: 'DJed for King Promise, creator of the Afrobeats hit "Terminator"',
    },
    {
      text: "Opened for Ty Dolla $ign at Safe and Sound Festival",
    },
  ],
  contact: {
    email: "rammie@comespin.ca",
    heading: "Click to Get in Touch",
    subtitle: "Let's talk!",
    buttonText: "Contact",
  },
  footer: {
    text: "\u00a9 2025 RAMMIE. All rights reserved.",
  },
};
