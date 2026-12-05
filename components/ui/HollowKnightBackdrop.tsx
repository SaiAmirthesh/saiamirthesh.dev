"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { getAssetPath } from "@/lib/utils";

const BACKGROUNDS = [
  "/images/image.png", // Hero & Academics (Lifeblood cavern)
  "/images/bg1.jpg",   // Internships (Dreamcatcher bench)
  "/images/bg2.jpg",   // Projects & Skills (Greenpath lantern bench)
  "/images/bg3.jpg",   // Activity & Contact (Queen's Gardens pavilion)
];

const MOTES = [
  { left: "10%", top: "78%", size: 2.5, duration: 9, delay: 0 },
  { left: "22%", top: "62%", size: 2, duration: 11, delay: 1.5 },
  { left: "38%", top: "84%", size: 3, duration: 10, delay: 0.8 },
  { left: "54%", top: "70%", size: 2, duration: 12, delay: 2.2 },
  { left: "69%", top: "82%", size: 2.5, duration: 8.5, delay: 1.1 },
  { left: "83%", top: "65%", size: 2, duration: 10.5, delay: 0.4 },
  { left: "91%", top: "80%", size: 3, duration: 11.5, delay: 2.8 },
  { left: "16%", top: "40%", size: 2, duration: 13, delay: 1.9 },
  { left: "74%", top: "36%", size: 2.5, duration: 9.5, delay: 0.6 },
];

export default function HollowKnightBackdrop() {
  const { scrollYProgress } = useScroll();

  // Smooth crossfade opacities across the 4 scenic backdrops as user scrolls
  const opacity0 = useTransform(scrollYProgress, [0, 0.22, 0.34], [1, 1, 0]);
  const opacity1 = useTransform(scrollYProgress, [0.18, 0.32, 0.52, 0.64], [0, 1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.46, 0.60, 0.78, 0.88], [0, 1, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.72, 0.86, 1], [0, 1, 1]);

  // Subtle parallax drift on scroll
  const scale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);
  const yShift = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);

  const opacities = [opacity0, opacity1, opacity2, opacity3];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#050608]"
    >
      {BACKGROUNDS.map((src, idx) => (
        <motion.div
          key={src}
          style={{ opacity: opacities[idx], scale, y: yShift }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={getAssetPath(src)}
            alt=""
            className="w-full h-full object-cover object-center select-none"
          />
        </motion.div>
      ))}

      {/* Atmospheric Dark Hollow Knight Overlay (keeps minimalist contrast razor-sharp) */}
      <div className="absolute inset-0 bg-[#050608]/72" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(8,12,20,0.28) 0%, rgba(5,6,8,0.82) 72%, rgba(4,5,7,0.95) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/80 via-transparent to-[#050608]/92" />

      {/* Subtle Floating Soul / Lumafly Motes */}
      <div className="absolute inset-0 overflow-hidden">
        {MOTES.map((mote, i) => (
          <motion.span
            key={i}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
            }}
            animate={{
              y: [0, -70, -130],
              opacity: [0, 0.55, 0],
              scale: [0.8, 1.15, 0.7],
            }}
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-[#dbeafe] shadow-[0_0_8px_rgba(191,219,254,0.8)]"
          />
        ))}
      </div>
    </div>
  );
}
