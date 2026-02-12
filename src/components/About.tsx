"use client";

import { useState } from "react";
import { content } from "@/data/content";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  const truncated = content.bio.slice(0, 250) + "...";

  return (
    <section id="about" className="py-12 px-4">
      <h2 className="text-2xl font-bold mb-4">About</h2>
      <p className="text-white/80 leading-relaxed text-sm">
        {expanded ? content.bio : truncated}
      </p>
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-blue-400 hover:text-blue-300 text-sm mt-2 cursor-pointer bg-transparent border-none p-0"
      >
        {expanded ? "Read Less" : "Read More"}
      </button>
    </section>
  );
}
