"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { bioData } from "@/data/bio";
import { getAssetPath } from "@/lib/utils";

function LifebloodTopFlourish() {
  return (
    <svg
      viewBox="0 0 460 32"
      className="w-64 max-w-full sm:w-[420px] h-8 text-[#f2efe9]/90"
      fill="none"
      aria-hidden="true"
    >
      {/* Left & Right Tapered Lines */}
      <path d="M8 15H172" stroke="currentColor" strokeWidth="1.2" />
      <path d="M288 15H452" stroke="currentColor" strokeWidth="1.2" />

      {/* Center Beetle / Crest */}
      <ellipse cx="230" cy="14" rx="7" ry="9" stroke="currentColor" strokeWidth="1.3" />
      <path d="M225 12H235M225 16H235" stroke="currentColor" strokeWidth="1" />
      <circle cx="230" cy="7" r="1.5" fill="currentColor" />

      {/* Left Curly Swirls */}
      <path
        d="M222 14C214 6 202 8 200 15C198 22 206 26 211 21C214 18 211 14 207 15"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M200 15C192 24 180 23 177 16C175 11 180 7 185 10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M192 22C189 27 182 28 179 25"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Right Curly Swirls (Mirrored) */}
      <path
        d="M238 14C246 6 258 8 260 15C262 22 254 26 249 21C246 18 249 14 253 15"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M260 15C268 24 280 23 283 16C285 11 280 7 275 10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M268 22C271 27 278 28 281 25"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function VerticalOrnateRule() {
  return (
    <svg
      viewBox="0 0 24 260"
      className="w-5 h-56 text-[#f2efe9]/75 shrink-0 hidden lg:block"
      fill="none"
      aria-hidden="true"
    >
      <path d="M12 4V192" stroke="currentColor" strokeWidth="1.1" />
      <path d="M12 224V256" stroke="currentColor" strokeWidth="1.1" />
      {/* Diamond & Curl Ornament */}
      <path
        d="M12 194L17 208L12 222L7 208L12 194Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M5 204C2 204 2 212 5 212M19 204C22 204 22 212 19 212"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="12" cy="208" r="1.8" fill="currentColor" />
    </svg>
  );
}

export default function AboutSection() {
  return (
    <section
      id="academics"
      className="py-28 md:py-36 px-6 md:px-12 bg-transparent border-t border-[#e8e4dc]/[0.08]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Centered Lifeblood-Style Ornate Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center flex flex-col items-center"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#e8e4dc]/45 uppercase mb-2">
            01 / Lore &amp; Standing
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.14em] text-[#f2efe9] uppercase">
            Academics
          </h2>
          <div className="mt-1">
            <LifebloodTopFlourish />
          </div>
        </motion.div>

        {/* Open Box-Free 2-Column Layout + Vertical Right Ornate Rule */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-14"
        >
          {/* Left Side: College Name & GPA (no box, no coursework) */}
          <div className="lg:w-[42%] space-y-6 lg:pr-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#e8e4dc]/45 block mb-2">
                Institution
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#f2efe9] tracking-wide leading-snug">
                {bioData.education.institution}
              </h3>
              <p className="text-sm sm:text-base text-[#e8e4dc]/70 font-sans mt-2 leading-relaxed">
                {bioData.education.degree}
              </p>
            </div>

            <div className="pt-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#e8e4dc]/45 block mb-1">
                Standing · CGPA
              </span>
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#f2efe9] tracking-wider">
                9.44
                <span className="text-base font-normal text-[#e8e4dc]/45 ml-2">
                  / 10
                </span>
              </div>
            </div>
          </div>

          {/* Right Side: About Description (open floating typography like Lifeblood) */}
          <div className="flex-1 space-y-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#e8e4dc]/45 block mb-3">
                Description:
              </span>
              <p className="text-base sm:text-lg text-[#f2efe9]/90 font-sans leading-relaxed">
                Computer Science undergraduate at VIT focused on backend
                engineering, distributed systems, and applied AI. I learn by
                building—turning ideas into clean, resilient software.
              </p>
              <p className="text-sm sm:text-base text-[#e8e4dc]/70 font-sans leading-relaxed mt-4">
                {bioData.location} · Exploring fault-tolerant APIs, data
                pipelines, and low-latency agentic systems.
              </p>
            </div>

            {/* Ornate Links */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-8">
              <a
                href={getAssetPath("/Sai_Resume.pdf")}
                download="Sai_Amirthesh_Resume.pdf"
                className="inline-flex items-center gap-2 font-display text-xs tracking-[0.24em] uppercase text-[#f2efe9] hover:text-[#dbeafe] transition-colors"
              >
                <span className="text-[#e8e4dc]/60">❖</span>
                <span>Resume PDF</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={bioData.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-display text-xs tracking-[0.24em] uppercase text-[#e8e4dc]/75 hover:text-[#f2efe9] transition-colors"
              >
                <span className="text-[#e8e4dc]/50">❖</span>
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Far-Right Decorative Vertical Hallownest Rule */}
          <VerticalOrnateRule />
        </motion.div>
      </div>
    </section>
  );
}
