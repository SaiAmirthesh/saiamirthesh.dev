"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { bioData } from "@/data/bio";
import { getAssetPath } from "@/lib/utils";

export default function AboutSection() {
  const coursework = [
    "Data Structures & Algorithms",
    "Operating Systems",
    "DBMS",
    "Computer Networks",
    "OOP & Design",
  ];

  return (
    <section
      id="academics"
      className="py-28 md:py-36 px-6 md:px-12 bg-[#060606] border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex items-center justify-between"
        >
          <span className="text-[11px] font-mono tracking-[0.28em] text-white/40 uppercase">
            01 / Academics
          </span>
          <span className="text-[11px] font-mono tracking-[0.2em] text-white/30 uppercase">
            {bioData.location}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Academic Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="lg:col-span-7 space-y-8"
          >
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-white/40 mb-2">
                University
              </p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                {bioData.education.institution}
              </h2>
              <p className="text-sm sm:text-base text-white/60 mt-2 font-light">
                {bioData.education.degree}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-white/[0.08]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 block mb-1">
                  CGPA
                </span>
                <span className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  9.44
                  <span className="text-sm font-normal text-white/35 ml-1">
                    / 10
                  </span>
                </span>
              </div>

              <div className="col-span-1 sm:col-span-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 block mb-2.5">
                  Core Coursework
                </span>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <span
                      key={course}
                      className="text-[11px] font-mono text-white/65 border border-white/10 px-2.5 py-1 bg-[#0b0b0b]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Very Short Description */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 flex flex-col justify-between lg:border-l lg:border-white/[0.08] lg:pl-12 space-y-8"
          >
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/40 mb-4">
                About
              </p>
              <p className="text-base sm:text-lg text-white/75 font-light leading-relaxed">
                Computer Science undergraduate at VIT focused on backend
                engineering, distributed systems, and applied AI. I learn by
                building—turning ideas into clean, resilient software.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href={getAssetPath("/Sai_Resume.pdf")}
                download="Sai_Amirthesh_Resume.pdf"
                className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-white border border-white/25 hover:border-white hover:bg-white hover:text-black px-5 py-3 transition-all duration-200"
              >
                <span>Resume PDF</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={bioData.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono tracking-[0.18em] uppercase text-white/50 hover:text-white transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
