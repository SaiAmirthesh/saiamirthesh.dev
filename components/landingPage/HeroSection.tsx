"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Code2, Mail } from "lucide-react";
import { bioData } from "@/data/bio";
import { getAssetPath } from "@/lib/utils";

const LORE_WHISPERS = [
  "Mothwing Cloak · Dash",
  "Soul Focused",
  "Hallownest Beckons",
  "Scroll to Descend",
];

function FootAlignedKnight({
  isRunning,
  facing = "right",
  scale = 1,
}: {
  isRunning: boolean;
  facing?: "left" | "right";
  scale?: number;
}) {
  // Both 400x450 GIFs have measured transparent bottom padding (125px idle, 130px dash).
  // Mounting both stacked with opacity toggle avoids any frame flicker and keeps feet locked at y=0.
  return (
    <div
      className="relative w-28 h-32 sm:w-32 sm:h-36 overflow-hidden pointer-events-none select-none"
      style={{
        transform: `scale(${facing === "left" ? -scale : scale}, ${scale})`,
        transformOrigin: "bottom center",
      }}
    >
      {/* Standing / Idle Sprite (bbox y: 160..324, centerX: 0.468, bottomPad: 125/450) */}
      <img
        src={getAssetPath(
          "/gifs/little_ghost_sprite_idle_gif_by_neoabyssalblue_dhwndv1.gif"
        )}
        alt="Hollow Knight Standing Sprite"
        style={{ bottom: "-68px", left: "calc(50% + 7px)" }}
        className={`absolute -translate-x-1/2 w-[220px] h-[247px] max-w-none pixelated drop-shadow-[0_0_22px_rgba(219,234,254,0.55)] transition-opacity duration-75 ${
          isRunning ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Running / Dash Sprite (bbox y: 160..319, centerX: 0.505, bottomPad: 130/450) */}
      <img
        src={getAssetPath(
          "/gifs/hk_ghost_dash_jus_sprite_2025_by_neoabyssalblue_dkse9yb.gif"
        )}
        alt="Hollow Knight Running Sprite"
        style={{ bottom: "-71px", left: "calc(50% - 1px)" }}
        className={`absolute -translate-x-1/2 w-[220px] h-[247px] max-w-none pixelated drop-shadow-[0_0_26px_rgba(219,234,254,0.75)] transition-opacity duration-75 ${
          isRunning ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const [isDashing, setIsDashing] = useState(false);
  const [dashCount, setDashCount] = useState(0);
  const [ledgeJumping, setLedgeJumping] = useState(false);

  // Live scroll-state detection for standing vs. running sprite
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollFacing, setScrollFacing] = useState<"left" | "right">("right");
  const lastScrollY = useRef(0);
  const scrollIdleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (Math.abs(delta) > 0.5) {
        setIsScrolling(true);
        setScrollFacing(delta > 0 ? "right" : "left");

        if (scrollIdleTimer.current) {
          clearTimeout(scrollIdleTimer.current);
        }
        scrollIdleTimer.current = setTimeout(() => {
          setIsScrolling(false);
        }, 150);

        lastScrollY.current = currentY;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollIdleTimer.current) clearTimeout(scrollIdleTimer.current);
    };
  }, []);

  // Top perched sprite parallax
  const idleY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const idleOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  // Bottom ledge runner position along ground track
  const runnerLeft = useTransform(scrollYProgress, [0, 0.85], ["8%", "82%"]);
  const runnerOpacity = useTransform(
    scrollYProgress,
    [0, 0.78, 0.98],
    [1, 1, 0]
  );

  const triggerHeroDash = () => {
    if (isDashing) return;
    setIsDashing(true);
    setDashCount((c) => c + 1);
    setTimeout(() => setIsDashing(false), 750);
  };

  const triggerLedgeJump = () => {
    if (ledgeJumping) return;
    setLedgeJumping(true);
    setTimeout(() => setLedgeJumping(false), 600);
  };

  const socialLinks = [
    { icon: Github, href: bioData.links.github, label: "GitHub" },
    { icon: Linkedin, href: bioData.links.linkedin, label: "LinkedIn" },
    { icon: Code2, href: bioData.links.leetcode, label: "LeetCode" },
    { icon: Mail, href: `mailto:${bioData.links.email}`, label: "Email" },
  ];

  const whisper = LORE_WHISPERS[(dashCount - 1) % LORE_WHISPERS.length];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full bg-transparent flex flex-col justify-center items-center px-6 md:px-12 overflow-hidden select-none"
    >
      {/* Center Composition (2-line name in Trajan + interactive perched sprite) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-start max-w-5xl"
      >
        <div className="w-full flex items-end justify-between gap-6 mb-1">
          <span className="text-[11px] sm:text-xs font-mono tracking-[0.35em] text-[#e8e4dc]/60 uppercase ml-1">
            I AM
          </span>

          {/* Interactive Little Ghost Sprite Perched Above Name */}
          <motion.div
            style={{ y: idleY, opacity: idleOpacity }}
            className="relative flex flex-col items-center"
          >
            <AnimatePresence>
              {isDashing && (
                <motion.span
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: -10, scale: 1 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.25 }}
                  className="absolute -top-6 whitespace-nowrap text-[10px] font-display tracking-[0.22em] text-[#dbeafe] uppercase drop-shadow-[0_0_8px_rgba(219,234,254,0.8)]"
                >
                  {whisper}
                </motion.span>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={triggerHeroDash}
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.96 }}
              animate={
                isDashing
                  ? { x: [0, 72, 0], scale: [1, 1.08, 1] }
                  : { y: [0, -4, 0] }
              }
              transition={
                isDashing
                  ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
              }
              aria-label="Interact with Little Ghost sprite"
              title="Click to Dash"
              className="group relative cursor-pointer focus:outline-none flex flex-col items-center"
            >
              {isDashing && (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0.8 }}
                  animate={{ scale: 1.9, opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="absolute inset-4 rounded-full border border-[#dbeafe]/70 pointer-events-none"
                />
              )}

              <FootAlignedKnight isRunning={isDashing} facing="right" scale={0.9} />

              <span className="block text-[9px] font-mono tracking-[0.24em] text-[#e8e4dc]/35 group-hover:text-[#dbeafe]/80 uppercase mt-1 transition-colors">
                [ Click to Dash ]
              </span>
            </motion.button>
          </motion.div>
        </div>

        <h1 className="font-display font-bold uppercase text-[#f2efe9] leading-[0.92] tracking-[0.03em] text-[clamp(3rem,10vw,7.75rem)] drop-shadow-[0_10px_36px_rgba(0,0,0,0.9)]">
          <span className="block">SAI</span>
          <span className="block">AMIRTHESH</span>
        </h1>

        <div className="w-full flex items-center justify-between mt-5 gap-4">
          <div className="hidden sm:flex items-center gap-2 flex-1 max-w-[200px] opacity-45">
            <span className="w-1.5 h-1.5 rotate-45 border border-[#e8e4dc]" />
            <span className="h-px flex-1 bg-gradient-to-r from-[#e8e4dc]/80 to-transparent" />
          </div>

          <span className="text-[11px] sm:text-xs font-display tracking-[0.3em] text-[#e8e4dc]/70 uppercase ml-auto">
            BACKEND &amp; AI ENGINEER
          </span>
        </div>
      </motion.div>

      {/* Scroll-Based Ground Track & Sprite (Standing when still, Running when scrolling) */}
      <motion.div
        style={{ opacity: runnerOpacity }}
        className="absolute bottom-8 left-14 right-14 sm:left-24 sm:right-24 max-w-5xl mx-auto z-10 pointer-events-none"
      >
        {/* Ground Hairline Ledge */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#e8e4dc]/35 to-transparent" />

        {/* Foot-Locked Scroll Runner */}
        <motion.button
          type="button"
          onClick={triggerLedgeJump}
          style={{ left: runnerLeft }}
          animate={ledgeJumping ? { y: [0, -44, 0] } : { y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          aria-label="Scroll Knight Sprite"
          title="Scroll to run · Click to jump"
          className="absolute bottom-0 -translate-x-1/2 pointer-events-auto cursor-pointer focus:outline-none"
        >
          <FootAlignedKnight
            isRunning={isScrolling || ledgeJumping}
            facing={scrollFacing}
            scale={1.08}
          />
        </motion.button>
      </motion.div>

      {/* Bottom-Left Vertical Social Stack */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute bottom-8 left-6 md:left-12 flex flex-col items-center gap-4 z-20"
      >
        {socialLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.label === "Email" ? undefined : "_blank"}
              rel={item.label === "Email" ? undefined : "noopener noreferrer"}
              aria-label={item.label}
              className="text-[#e8e4dc]/50 hover:text-[#f2efe9] transition-colors duration-200 p-1"
            >
              <Icon className="w-4 h-4 stroke-[1.6]" />
            </a>
          );
        })}
      </motion.div>

      {/* Bottom-Right Vertical Scroll Indicator */}
      <motion.a
        href="#academics"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute bottom-8 right-6 md:right-12 flex flex-col items-center gap-3 z-20 group cursor-pointer"
        aria-label="Scroll to Academics"
      >
        <span
          className="text-[9px] font-mono tracking-[0.32em] text-[#e8e4dc]/50 group-hover:text-[#f2efe9] transition-colors uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          SCROLL
        </span>
        <motion.span
          animate={{ scaleY: [0.6, 1, 0.6], opacity: [0.35, 0.85, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-[#e8e4dc]/55 origin-top"
        />
      </motion.a>
    </section>
  );
}
