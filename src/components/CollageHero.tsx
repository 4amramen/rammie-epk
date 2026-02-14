"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import styles from "./CollageHero.module.css";

/* Position tuple: [left vw, top vw, width vw, rotate deg] */
type P4 = [number, number, number, number];
type Item = { src: string; alt: string; z: number; d: P4; m: P4 };

const ITEMS: Item[] = [
  // Sticky note
  { src: "/images/collage/sticky-note.webp", alt: "Sticky note", z: 1,
    d: [31, 2, 17, 0], m: [28, 5, 38, 0] },
  // Vinyl record
  { src: "/images/collage/vinyl-record.webp", alt: "Vinyl record", z: 5,
    d: [53, 22, 17, 6], m: [44, 108, 38, 6] },
  // Camera
  { src: "/images/collage/camera.webp", alt: "Camera", z: 8,
    d: [19, 16, 24, -15], m: [2, 85, 52, -15] },
  // Beads row 1 (A S H L E)
  { src: "/images/collage/bead-01.webp", alt: "Bead", z: 10,
    d: [8, 9, 3.3, -12], m: [4, 10, 6.5, -12] },
  { src: "/images/collage/bead-02.webp", alt: "Bead", z: 10,
    d: [11, 8.5, 3.3, -12], m: [11, 9.5, 6.5, -12] },
  { src: "/images/collage/bead-03.webp", alt: "Bead", z: 10,
    d: [14, 9.5, 3.2, 9], m: [18, 10.5, 6.5, 9] },
  { src: "/images/collage/bead-04.webp", alt: "Bead", z: 10,
    d: [17, 8.5, 3.3, -12], m: [25, 9.5, 6.5, -12] },
  { src: "/images/collage/bead-05.webp", alt: "Bead", z: 10,
    d: [20, 9.2, 3.3, -12], m: [32, 10, 6.5, -12] },
  // Beads row 2 (hearts, stars, I, G, H)
  { src: "/images/collage/bead-06.webp", alt: "Bead", z: 10,
    d: [6, 12.5, 3.7, 25], m: [4, 18, 7, 25] },
  { src: "/images/collage/bead-07.webp", alt: "Bead", z: 10,
    d: [9, 13, 3.3, -12], m: [11, 18.5, 6.5, -12] },
  { src: "/images/collage/bead-08.webp", alt: "Bead", z: 10,
    d: [12, 12.5, 3.6, 23], m: [18, 18, 7, 23] },
  { src: "/images/collage/bead-09.webp", alt: "Bead", z: 10,
    d: [15, 13, 3.7, 25], m: [25, 18.5, 7, 25] },
  { src: "/images/collage/bead-10.webp", alt: "Bead", z: 10,
    d: [18, 12.5, 3.5, 17], m: [32, 18, 7, 17] },
  { src: "/images/collage/bead-11.webp", alt: "Bead", z: 10,
    d: [21, 13.5, 3.3, -12], m: [39, 18.5, 6.5, -12] },
  // Charms
  { src: "/images/collage/charms.webp", alt: "Charms", z: 4,
    d: [8, 19, 6, 6], m: [2, 110, 12, 6] },
  // Small purple flower (far right on desktop)
  { src: "/images/collage/flower-purple-3.webp", alt: "Small flower", z: 12,
    d: [88, 19, 4, 6], m: [52, 40, 8, 6] },
  // Purple flower large (left)
  { src: "/images/collage/flower-purple-1.webp", alt: "Purple flower", z: 6,
    d: [0, 17, 10, 6], m: [-3, 45, 26, 6] },
  // Ticket stubs (travelcard)
  { src: "/images/collage/ticket-stubs.webp", alt: "Ticket stubs", z: 7,
    d: [24, 33, 18, 6], m: [18, 165, 45, 6] },
  // Dried flower (daisy)
  { src: "/images/collage/dried-flower-large.webp", alt: "Dried flower", z: 3,
    d: [83, 10, 14, -10], m: [50, 42, 32, -10] },
  // Purple flower smaller (left)
  { src: "/images/collage/flower-purple-2.webp", alt: "Purple flower", z: 6,
    d: [2, 24, 6, 6], m: [0, 60, 16, 6] },
  // Pink envelope
  { src: "/images/collage/envelope-pink.webp", alt: "Pink envelope", z: 9,
    d: [56, 10, 20, -10], m: [48, 3, 52, -10] },
  // Jewelry dish
  { src: "/images/collage/jewelry-dish.webp", alt: "Jewelry dish", z: 5,
    d: [1, 28, 19, -17], m: [-5, 98, 38, -17] },
  // Cherries
  { src: "/images/collage/cherries.webp", alt: "Cherries", z: 15,
    d: [52, 40, 5, -13], m: [36, 155, 10, -13] },
  // Portrait photo
  { src: "/images/collage/portrait-photo.webp", alt: "Portrait", z: 4,
    d: [54, 25, 14, 7], m: [46, 102, 30, 7] },
  // Crossword
  { src: "/images/collage/crossword.webp", alt: "Crossword", z: 2,
    d: [82, 34, 17, -14], m: [-3, 140, 42, -14] },
  // Movie ticket
  { src: "/images/collage/movie-ticket.webp", alt: "Movie ticket", z: 11,
    d: [38, 36, 15, -13], m: [28, 178, 38, -13] },
  // Studio jams flyer
  { src: "/images/collage/studio-jams-flyer.webp", alt: "Studio jams flyer", z: 13,
    d: [60, 28, 19, 75], m: [48, 122, 42, 75] },
];

function useIsMobile(bp = 768) {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${bp}px)`);
    setMobile(mql.matches);
    const h = (e: MediaQueryListEvent) => setMobile(e.matches);
    mql.addEventListener("change", h);
    return () => mql.removeEventListener("change", h);
  }, [bp]);
  return mobile;
}

type DragState = {
  index: number;
  startX: number;
  startY: number;
  initX: number;
  initY: number;
  el: HTMLElement;
  rotate: number;
};

export default function CollageHero() {
  const isMobile = useIsMobile();
  const [offsets, setOffsets] = useState<Record<number, { x: number; y: number }>>({});
  const [zBoosts, setZBoosts] = useState<Record<number, number>>({});
  const nextZ = useRef(30);
  const drag = useRef<DragState | null>(null);

  // Reset drag offsets when switching layouts
  useEffect(() => {
    setOffsets({});
  }, [isMobile]);

  const onPointerDown = useCallback(
    (index: number, e: React.PointerEvent<HTMLDivElement>) => {
      const el = e.currentTarget;
      el.setPointerCapture(e.pointerId);
      const cur = offsets[index] || { x: 0, y: 0 };
      const p = isMobile ? ITEMS[index].m : ITEMS[index].d;
      drag.current = {
        index,
        startX: e.clientX,
        startY: e.clientY,
        initX: cur.x,
        initY: cur.y,
        el,
        rotate: p[3],
      };
      setZBoosts((prev) => ({ ...prev, [index]: nextZ.current++ }));
      el.style.cursor = "grabbing";
    },
    [offsets, isMobile],
  );

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX + d.initX;
    const dy = e.clientY - d.startY + d.initY;
    d.el.style.transform = `translate(${dx}px, ${dy}px) rotate(${d.rotate}deg)`;
  }, []);

  const onPointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX + d.initX;
    const dy = e.clientY - d.startY + d.initY;
    setOffsets((p) => ({ ...p, [d.index]: { x: dx, y: dy } }));
    d.el.style.cursor = "grab";
    drag.current = null;
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.collageWrap}>
        {ITEMS.map((item, i) => {
          const p = isMobile ? item.m : item.d;
          const off = offsets[i] || { x: 0, y: 0 };
          const z = zBoosts[i] ?? item.z;
          return (
            <div
              key={i}
              className={styles.item}
              style={{
                left: `${p[0]}vw`,
                top: `${p[1]}vw`,
                width: `${p[2]}vw`,
                zIndex: z,
                transform: `translate(${off.x}px, ${off.y}px) rotate(${p[3]}deg)`,
              }}
              onPointerDown={(e) => onPointerDown(i, e)}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.alt} draggable={false} />
            </div>
          );
        })}

        <div className={styles.title}>
          <h1>
            Paper
            <br />
            Archive
          </h1>
        </div>
      </div>
    </section>
  );
}
