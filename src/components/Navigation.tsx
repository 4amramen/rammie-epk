"use client";

import { content } from "@/data/content";

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-navy-950/90 backdrop-blur-md border-b border-white/10">
      <div
        className="flex overflow-x-auto gap-6 px-4 py-3 max-w-2xl mx-auto [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {content.navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-sm text-white/70 hover:text-white transition whitespace-nowrap"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
