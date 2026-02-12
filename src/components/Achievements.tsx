"use client";

import { useState } from 'react';
import { content } from '@/data/content';

export default function Achievements() {
  const [expanded, setExpanded] = useState(false);
  const items = expanded ? content.achievements : content.achievements.slice(0, 4);

  return (
    <section id="achievements" className="py-12 px-4">
      <h2 className="text-2xl font-bold mb-6">Recent Achievements</h2>
      <ul className="space-y-3">
        {items.map((achievement, index) => (
          <li key={index} className="flex">
            <span className="w-2 h-2 rounded-full bg-blue-400 mt-2 mr-3 shrink-0" />
            <span className="text-white/80 text-sm">{achievement.text}</span>
          </li>
        ))}
      </ul>
      {content.achievements.length > 4 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-blue-400 hover:text-blue-300 text-sm mt-4 cursor-pointer"
        >
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </section>
  );
}
