"use client";

import { useState } from 'react';
import { content } from '@/data/content';

export default function Achievements() {
  const [expanded, setExpanded] = useState(false);
  const items = expanded ? content.achievements : content.achievements.slice(0, 4);

  return (
    <section id="achievements" className="py-6">
      <h2 className="text-2xl font-semibold mb-4" style={{ letterSpacing: '-0.25px', lineHeight: '30px' }}>Recent Achievements</h2>
      <div className="bg-navy-800/50 rounded-xl p-5">
        <ul className="space-y-3">
          {items.map((achievement, index) => (
            <li key={index} className="flex">
              <span className="w-1.5 h-1.5 rounded-full bg-white/50 mt-2 mr-3 shrink-0" />
              <span className="text-base text-white/70 leading-5">{achievement.text}</span>
            </li>
          ))}
        </ul>
        {content.achievements.length > 4 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-3 text-sm text-white px-3 py-1.5 rounded-full border border-white hover:bg-white/10 transition cursor-pointer bg-transparent"
          >
            {expanded ? 'Show less' : 'Show more'}
          </button>
        )}
      </div>
    </section>
  );
}
