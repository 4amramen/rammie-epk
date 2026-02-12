"use client";

import { useState } from "react";
import { content } from "@/data/content";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  const truncated = content.bio.slice(0, 250) + "...";

  return (
    <section id="about" className="py-6">
      <h2 className="text-2xl font-semibold mb-4" style={{ letterSpacing: '-0.25px', lineHeight: '30px' }}>About</h2>
      <div className="bg-navy-800/50 rounded-xl p-5">
        <p className="text-base text-white/70 leading-5">
          {expanded ? content.bio : truncated}
        </p>
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 text-sm text-white px-3 py-1.5 rounded-full border border-white hover:bg-white/10 transition cursor-pointer bg-transparent"
        >
          {expanded ? "Read Less" : "Read More"}
        </button>
      </div>
    </section>
  );
}
