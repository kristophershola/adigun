"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  heightClass?: string;
  range?: number;
}

/**
 * 1:1 replica of Framer's ParallaxImage_prod:
 * - Outer container: overflow-hidden, rounded-[16px], static opacity: 1
 * - Inner layer: position absolute, inset: -25% 0%, height: 150%,
 *   translating smoothly via GPU translate3d(0, Y, 0) across [-151.5px, +151.5px]
 */
export function ParallaxImage({
  src,
  alt,
  className = "",
  heightClass = "h-[480px] min-[810px]:h-[620px] min-[1200px]:h-[742px]",
  range = 151.5,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-[16px] bg-[#f0f0f0] ${heightClass} ${className}`}
    >
      <motion.div
        style={{
          y,
          position: "absolute",
          top: "-25%",
          bottom: "-25%",
          left: 0,
          right: 0,
          width: "100%",
          height: "150%",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>
    </div>
  );
}
