"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Code2, Mail } from "lucide-react";
import { bioData } from "@/data/bio";

export default function HeroSection() {
  const socialLinks = [
    { icon: Github, href: bioData.links.github, label: "GitHub" },
    { icon: Linkedin, href: bioData.links.linkedin, label: "LinkedIn" },
    { icon: Code2, href: bioData.links.leetcode, label: "LeetCode" },
    { icon: Mail, href: `mailto:${bioData.links.email}`, label: "Email" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-[#060606] flex flex-col justify-center items-center px-6 md:px-12 overflow-hidden select-none"
    >
      {/* Center Composition (2-line name inspired by template) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-start max-w-4xl"
      >
        <span className="text-[10px] sm:text-xs font-mono tracking-[0.35em] text-white/40 uppercase mb-3 ml-1">
          I AM
        </span>

        <h1 className="font-display font-bold uppercase text-white leading-[0.88] tracking-[-0.04em] text-[clamp(3.25rem,11vw,8.5rem)]">
          <span className="block">SAI</span>
          <span className="block">AMIRTHESH</span>
        </h1>

        <div className="w-full flex justify-end mt-4">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.3em] text-white/45 uppercase">
            BACKEND &amp; AI ENGINEER
          </span>
        </div>
      </motion.div>

      {/* Bottom-Left Vertical Social Stack (matching template corner icons) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute bottom-8 left-6 md:left-12 flex flex-col items-center gap-4 z-10"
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
              className="text-white/35 hover:text-white transition-colors duration-200 p-1"
            >
              <Icon className="w-4 h-4 stroke-[1.6]" />
            </a>
          );
        })}
      </motion.div>

      {/* Bottom-Right Vertical Scroll Indicator (matching template) */}
      <motion.a
        href="#academics"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute bottom-8 right-6 md:right-12 flex flex-col items-center gap-3 z-10 group cursor-pointer"
        aria-label="Scroll to Academics"
      >
        <span
          className="text-[9px] font-mono tracking-[0.32em] text-white/40 group-hover:text-white/80 transition-colors uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          SCROLL
        </span>
        <motion.span
          animate={{ scaleY: [0.6, 1, 0.6], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-white/40 origin-top"
        />
      </motion.a>
    </section>
  );
}
