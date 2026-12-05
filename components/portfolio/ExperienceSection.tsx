"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, HardDrive, RotateCcw } from "lucide-react";
import { experienceData } from "@/data/experience";

export default function ExperienceSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedExp = experienceData.find((item) => item.id === selectedId) || null;

  const handleSelectSlot = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="internships"
      className="py-28 md:py-36 px-6 md:px-12 bg-[#060606] border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <span className="text-[11px] font-mono tracking-[0.28em] text-white/40 uppercase block mb-3">
              02 / Internships
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Load Experience
            </h2>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.18em] text-white/40 uppercase">
            <HardDrive className="w-3.5 h-3.5" />
            <span>Select a save file to load overview</span>
          </div>
        </motion.div>

        {/* Game Load Menu Grid: Left = Save Slots, Right = Expanded Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Save Slots */}
          <div className="lg:col-span-5 space-y-3">
            {experienceData.map((exp, idx) => {
              const isSelected = selectedId === exp.id;
              const slotNum = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={exp.id}
                  onClick={() => handleSelectSlot(exp.id)}
                  aria-expanded={isSelected}
                  className={`w-full text-left p-5 border transition-all duration-200 group relative ${
                    isSelected
                      ? "bg-[#111111] border-white text-white"
                      : "bg-[#090909] border-white/[0.09] text-white/70 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {/* Active left bar */}
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-[3px] transition-opacity duration-200 ${
                      isSelected ? "bg-white opacity-100" : "bg-white/40 opacity-0 group-hover:opacity-60"
                    }`}
                  />

                  <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.22em] uppercase mb-3">
                    <span className="flex items-center gap-2 text-white/45">
                      <span
                        className={`inline-block transition-transform duration-200 ${
                          isSelected ? "text-white translate-x-0.5" : "text-white/30"
                        }`}
                      >
                        ▶
                      </span>
                      SAVE FILE {slotNum}
                    </span>

                    <span
                      className={`px-2 py-0.5 border text-[9px] tracking-[0.18em] ${
                        exp.status === "Incoming"
                          ? "border-white/35 text-white"
                          : "border-white/15 text-white/55"
                      }`}
                    >
                      {exp.status === "Incoming" ? "STANDBY" : "CLEARED"}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight uppercase">
                        {exp.company}
                      </h3>
                      <p className="text-xs text-white/55 mt-1 font-light">
                        {exp.role}
                      </p>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? "text-white translate-x-1"
                          : "text-white/30 group-hover:text-white/70 group-hover:translate-x-0.5"
                      }`}
                    />
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono tracking-[0.16em] text-white/40 uppercase">
                    <span>DATE: {exp.period}</span>
                    <span>{isSelected ? "[ LOADED ]" : "[ CLICK TO LOAD ]"}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Expanded Overview Details */}
          <div className="lg:col-span-7 min-h-[280px]">
            <AnimatePresence mode="wait">
              {selectedExp ? (
                <motion.div
                  key={selectedExp.id}
                  initial={{ opacity: 0, x: -16, scale: 0.99 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -10, scale: 0.99 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="bg-[#0b0b0b] border border-white/25 p-6 sm:p-8 relative"
                >
                  {/* Top metadata bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-white inline-block" />
                      <span className="text-[10px] font-mono tracking-[0.25em] text-white/50 uppercase">
                        MISSION OVERVIEW // {selectedExp.company.toUpperCase()}
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedId(null)}
                      className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-[0.18em] text-white/40 hover:text-white uppercase transition-colors"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Unload</span>
                    </button>
                  </div>

                  {/* Role & Period */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
                    <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                      {selectedExp.role}
                    </h3>
                    <span className="text-xs font-mono text-white/45 uppercase tracking-wider">
                      {selectedExp.period}
                    </span>
                  </div>

                  {/* Overview Summary */}
                  <p className="text-sm sm:text-base text-white/75 font-light leading-relaxed mb-6">
                    {selectedExp.description}
                  </p>

                  {/* Mission Highlights */}
                  <div className="space-y-3 mb-7">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40 block">
                      Key Objectives &amp; Logs
                    </span>
                    <ul className="space-y-2.5">
                      {selectedExp.highlights.map((item, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-3 text-xs sm:text-sm text-white/65 font-light leading-relaxed"
                        >
                          <span className="font-mono text-white/40 mt-0.5 select-none">
                            0{hIdx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Equipped Loadout */}
                  <div className="pt-5 border-t border-white/[0.08]">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40 block mb-3">
                      Equipped Stack
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedExp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2.5 py-1 bg-[#060606] border border-white/15 text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty-slot"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="h-full min-h-[280px] border border-dashed border-white/[0.12] bg-[#080808] p-8 flex flex-col items-center justify-center text-center"
                >
                  <span className="text-[10px] font-mono tracking-[0.28em] text-white/35 uppercase mb-3">
                    [ NO SAVE FILE LOADED ]
                  </span>
                  <p className="text-sm text-white/50 font-light max-w-sm">
                    Click an internship slot on the left to expand its mission
                    overview, highlights, and technical stack here.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
