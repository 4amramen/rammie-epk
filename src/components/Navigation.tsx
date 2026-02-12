"use client";

import { content } from "@/data/content";

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-navy-950/90 backdrop-blur-md border-b border-white/10">
      <div
        className="flex overflow-x-auto gap-2 px-4 py-3 mx-auto [&::-webkit-scrollbar]:hidden"
        style={{ maxWidth: '736px', scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
      >
        {content.navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-sm text-white/70 hover:text-white transition whitespace-nowrap px-3 py-1.5 rounded-full border border-white/20 hover:border-white/40"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
