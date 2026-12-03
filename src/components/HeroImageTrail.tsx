"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const TRAIL_IMAGES = [
  "/images/aR8lgPFFN66VCepoexfO7uVoBo.png",
  "/images/WfjyjpbcSAD5SW0wW4fAMJ5fdU.png",
  "/images/BTQpZt0GQxcasBQOg220Aah6dk.png",
  "/images/x6biEM2tYMX5VxsnB9BUYt7lZ0.png",
];

interface TrailItem {
  id: number;
  x: number;
  y: number;
  src: string;
  rotation: number;
}

export function HeroImageTrail({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const counterRef = useRef(0);
  const [items, setItems] = useState<TrailItem[]>([]);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.innerWidth < 1200) return;

    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (lastPosRef.current) {
      const dx = x - lastPosRef.current.x;
      const dy = y - lastPosRef.current.y;
      if (Math.hypot(dx, dy) < 95) return;
    }

    lastPosRef.current = { x, y };
    const id = ++counterRef.current;
    const src = TRAIL_IMAGES[id % TRAIL_IMAGES.length];
    const rotation = ((id % 5) - 2) * 3;

    setItems((prev) => [...prev.slice(-6), { id, x, y, src, rotation }]);

    window.setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }, 850);
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="relative w-full"
    >
      {/* Desktop-only floating blurred portrait trail overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden min-[1200px]:block absolute inset-0 mx-auto max-w-[1104px] overflow-visible z-[2]"
      >
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.65, rotate: item.rotation }}
              animate={{ opacity: 0.85, scale: 1, rotate: item.rotation }}
              exit={{ opacity: 0, scale: 0.8, y: 12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "absolute",
                left: item.x - 68,
                top: item.y - 84,
                width: 136,
                height: 168,
                borderRadius: 12,
                overflow: "hidden",
                filter: "blur(4px)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {children}
    </div>
  );
}
