"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experienceData } from "@/data/experience";
import { getAssetPath } from "@/lib/utils";

function ProfileCornerFiligree({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 60V18C4 10 10 4 18 4H60"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M4 22C9 22 14 17 14 10C14 6 11 4 8 4"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M22 4C22 9 17 14 10 14"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="8" cy="8" r="2" fill="currentColor" />
    </svg>
  );
}

function SoulMaskIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 24"
      className="w-3.5 h-4"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 2C14.5 2 17 5.5 17 11C17 16.5 14 21.5 10 22C6 21.5 3 16.5 3 11C3 5.5 5.5 2 10 2Z"
        fill={filled ? "#f2efe9" : "transparent"}
        stroke="#f2efe9"
        strokeWidth="1.4"
      />
      {filled && (
        <>
          <circle cx="7.5" cy="11" r="1.3" fill="#050608" />
          <circle cx="12.5" cy="11" r="1.3" fill="#050608" />
        </>
      )}
    </svg>
  );
}

export default function ExperienceSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const selectedExp =
    experienceData.find((item) => item.id === selectedId) || null;

  const slotBackgrounds = ["/images/bg1.jpg", "/images/bg2.jpg"];

  const handleToggleSlot = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="internships"
      className="py-28 md:py-36 px-6 md:px-12 bg-transparent border-t border-[#e8e4dc]/[0.08]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Hollow Knight "SELECT PROFILE" Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center flex flex-col items-center"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#e8e4dc]/45 uppercase mb-2">
            02 / Internships
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.14em] text-[#f2efe9] uppercase">
            Select Profile
          </h2>

          {/* Ornate divider */}
          <svg
            viewBox="0 0 320 24"
            className="w-64 sm:w-80 h-6 mt-2 text-[#f2efe9]/75"
            fill="none"
            aria-hidden="true"
          >
            <path d="M10 12H138" stroke="currentColor" strokeWidth="1" />
            <path d="M182 12H310" stroke="currentColor" strokeWidth="1" />
            <circle cx="160" cy="12" r="5" stroke="currentColor" strokeWidth="1.2" />
            <path
              d="M148 12C152 6 168 6 172 12C168 18 152 18 148 12Z"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="160" cy="12" r="1.5" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Left: 2 Save Profiles | Right: Description Panel (in place of the 2 extra slots) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 6 columns: 2 Vertical Profile Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {experienceData.map((exp, idx) => {
              const isSelected = selectedId === exp.id;
              const isHighlighted = isSelected || hoveredId === exp.id;
              const slotNum = idx + 1;
              const bgImg = slotBackgrounds[idx % slotBackgrounds.length];
              const masksFilled = exp.status === "Completed" ? 5 : 4;

              return (
                <motion.button
                  key={exp.id}
                  type="button"
                  onClick={() => handleToggleSlot(exp.id)}
                  onMouseEnter={() => setHoveredId(exp.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  aria-expanded={isSelected}
                  className="relative h-[320px] sm:h-[380px] lg:h-[420px] text-left group focus:outline-none overflow-visible"
                >
                  {/* Side diamond selection pointers */}
                  <span
                    className={`hidden sm:block absolute -left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#f2efe9] transition-opacity duration-200 ${
                      isHighlighted ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    ◆
                  </span>
                  <span
                    className={`hidden sm:block absolute -right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#f2efe9] transition-opacity duration-200 ${
                      isHighlighted ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    ◆
                  </span>

                  {/* Inner Card Frame */}
                  <div
                    className={`relative w-full h-full overflow-hidden transition-all duration-300 ${
                      isSelected
                        ? "bg-[#0a0d14]/95 shadow-[0_0_28px_rgba(219,234,254,0.18)]"
                        : "bg-[#07090d]/85"
                    }`}
                  >
                    <img
                      src={getAssetPath(bgImg)}
                      alt=""
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 ${
                        isSelected
                          ? "opacity-75 scale-105"
                          : "opacity-55 group-hover:opacity-75 group-hover:scale-105"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/70" />

                    {/* Corner Filigrees */}
                    <ProfileCornerFiligree
                      className={`w-16 h-16 absolute top-0 left-0 z-20 transition-colors ${
                        isSelected ? "text-[#dbeafe]" : "text-[#f2efe9]"
                      }`}
                    />
                    <ProfileCornerFiligree
                      className={`w-16 h-16 absolute bottom-0 right-0 rotate-180 z-20 transition-colors ${
                        isSelected ? "text-[#dbeafe]" : "text-[#f2efe9]"
                      }`}
                    />

                    {/* Content inside Save Slot */}
                    <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                      {/* Top Row: Soul Vessel + Health Masks */}
                      <div className="flex items-start justify-between gap-2 pt-1">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full border border-[#f2efe9]/70 bg-[#050608]/80 flex items-center justify-center shadow-[0_0_10px_rgba(219,234,254,0.3)]">
                            <span
                              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                                isSelected ? "bg-[#f2efe9]" : "bg-[#dbeafe]"
                              }`}
                            />
                          </div>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, mIdx) => (
                              <SoulMaskIcon
                                key={mIdx}
                                filled={mIdx < masksFilled}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Middle Info */}
                      <div className="space-y-1.5 my-auto pt-6">
                        <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-[#dbeafe]/85 border border-[#dbeafe]/30 px-2 py-0.5 bg-black/50">
                          {isSelected
                            ? "Loaded"
                            : exp.status === "Incoming"
                            ? "Incoming"
                            : "Completed"}
                        </span>
                        <p className="text-sm text-[#e8e4dc]/85 font-sans leading-snug pt-1">
                          {exp.role}
                        </p>
                      </div>

                      {/* Bottom Row: Slot Number + Company + Period */}
                      <div className="flex items-end justify-between gap-2 pt-3 border-t border-[#e8e4dc]/15">
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-display text-2xl text-[#f2efe9] leading-none">
                            {slotNum}.
                          </span>
                          <span className="font-display text-lg tracking-wider uppercase text-[#f2efe9] truncate">
                            {exp.company}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-[#e8e4dc]/60 uppercase shrink-0">
                          {exp.period}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right 6 columns: Description Box when clicked, else "Click to view experience" */}
          <div className="lg:col-span-6 relative min-h-[260px] lg:h-[420px]">
            <AnimatePresence mode="wait">
              {selectedExp ? (
                <motion.div
                  key={selectedExp.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full bg-[#080a0e]/88 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between overflow-y-auto"
                >
                  <ProfileCornerFiligree className="w-16 h-16 absolute top-0 left-0 text-[#f2efe9]/75" />
                  <ProfileCornerFiligree className="w-16 h-16 absolute bottom-0 right-0 rotate-180 text-[#f2efe9]/75" />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#e8e4dc]/12">
                      <div>
                        <span className="text-[10px] font-mono tracking-[0.22em] text-[#e8e4dc]/50 uppercase block mb-1">
                          {`${selectedExp.company} · ${selectedExp.period}`}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f2efe9] tracking-wide uppercase">
                          {selectedExp.role}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedId(null)}
                        className="font-display text-[11px] tracking-[0.22em] text-[#e8e4dc]/70 hover:text-[#f2efe9] uppercase border border-[#e8e4dc]/25 hover:border-[#f2efe9] px-3.5 py-1.5 transition-colors"
                      >
                        Back
                      </button>
                    </div>

                    <p className="text-sm sm:text-base text-[#f2efe9]/90 font-sans leading-relaxed mb-5">
                      {selectedExp.description}
                    </p>

                    <div className="space-y-2.5 mb-5">
                      <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#e8e4dc]/45 block">
                        Quest Log
                      </span>
                      <ul className="space-y-2">
                        {selectedExp.highlights.map((item, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#e8e4dc]/80 font-sans leading-relaxed"
                          >
                            <span className="text-[#dbeafe]/70 text-[10px] mt-1">
                              ◆
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-[#e8e4dc]/12">
                    <div className="flex flex-wrap gap-1.5">
                      {selectedExp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2.5 py-1 bg-[#050608]/85 border border-[#e8e4dc]/15 text-[#e8e4dc]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="prompt-slot"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative h-full bg-[#06070a]/55 backdrop-blur-sm flex flex-col items-center justify-center text-center p-8 select-none"
                >
                  <ProfileCornerFiligree className="w-16 h-16 absolute top-0 left-0 text-[#e8e4dc]/55" />
                  <ProfileCornerFiligree className="w-16 h-16 absolute bottom-0 right-0 rotate-180 text-[#e8e4dc]/55" />

                  <span className="text-xs text-[#e8e4dc]/40 mb-3">◆</span>
                  <p className="font-display text-sm sm:text-base tracking-[0.24em] text-[#e8e4dc]/75 uppercase">
                    Click to View Experience
                  </p>
                  <p className="mt-2 text-xs font-sans text-[#e8e4dc]/45 max-w-xs">
                    Select profile 1 or 2 on the left to load mission details and
                    equipped tools.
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
