"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, ListMusic, Check } from "lucide-react";
import { skillCategoriesData } from "@/data/skills";

export default function SkillsSection() {
  const [activePlaylistIdx, setActivePlaylistIdx] = useState(0);
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activePlaylist = skillCategoriesData[activePlaylistIdx];
  const activeSkill =
    activePlaylist.skills[activeSkillIdx] || activePlaylist.skills[0];

  const handleSelectPlaylist = (idx: number) => {
    setActivePlaylistIdx(idx);
    setActiveSkillIdx(0);
    setIsPlaying(false);
  };

  const handleSelectSkill = (idx: number) => {
    if (idx === activeSkillIdx) {
      setIsPlaying((p) => !p);
    } else {
      setActiveSkillIdx(idx);
      setIsPlaying(true);
    }
  };

  const handlePrevSkill = () => {
    setActiveSkillIdx(
      (i) => (i - 1 + activePlaylist.skills.length) % activePlaylist.skills.length
    );
    setIsPlaying(true);
  };

  const handleNextSkill = () => {
    setActiveSkillIdx((i) => (i + 1) % activePlaylist.skills.length);
    setIsPlaying(true);
  };

  return (
    <section
      id="skills"
      className="py-28 md:py-36 px-6 md:px-12 bg-[#060606] border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <span className="text-[11px] font-mono tracking-[0.28em] text-white/40 uppercase block mb-3">
              04 / Skills
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Technical Playlists
            </h2>
          </div>

          <span className="text-[11px] font-mono tracking-[0.18em] text-white/40 uppercase">
            {skillCategoriesData.length} Collections
          </span>
        </motion.div>

        {/* Spotify Playlist Shell */}
        <div className="bg-[#0a0a0a] border border-white/[0.09] rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Sidebar: Playlists */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/[0.08] p-4 sm:p-5 bg-[#080808]">
              <div className="flex items-center gap-2 px-2 pb-3 mb-2 border-b border-white/[0.06] text-[10px] font-mono tracking-[0.22em] text-white/40 uppercase">
                <ListMusic className="w-3.5 h-3.5" />
                <span>Your Library</span>
              </div>

              <div className="space-y-1">
                {skillCategoriesData.map((cat, idx) => {
                  const isActive = idx === activePlaylistIdx;
                  return (
                    <button
                      key={cat.category}
                      onClick={() => handleSelectPlaylist(idx)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-3 transition-colors ${
                        isActive
                          ? "bg-white/[0.09] text-white"
                          : "text-white/55 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded flex items-center justify-center shrink-0 font-mono text-xs border ${
                          isActive
                            ? "bg-white text-black border-white font-bold"
                            : "bg-[#121212] text-white/60 border-white/10"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium truncate">
                          {cat.category}
                        </p>
                        <p className="text-[10px] font-mono text-white/40">
                          Playlist · {cat.skills.length} tracks
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Playlist Tracks */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between pb-4 mb-2 border-b border-white/[0.07]">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40">
                      Playlist
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                      {activePlaylist.category}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-white/40">
                    {activePlaylist.skills.length} skills
                  </span>
                </div>

                {/* Track Rows */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePlaylist.category}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="divide-y divide-white/[0.04]"
                  >
                    {activePlaylist.skills.map((skill, sIdx) => {
                      const isCurrent = sIdx === activeSkillIdx;
                      return (
                        <div
                          key={skill.name}
                          onClick={() => handleSelectSkill(sIdx)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleSelectSkill(sIdx);
                            }
                          }}
                          className={`py-3 px-3 rounded-lg flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                            isCurrent
                              ? "bg-white/[0.06]"
                              : "hover:bg-white/[0.03]"
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`w-5 text-xs font-mono text-center shrink-0 ${
                                isCurrent ? "text-[#1DB954]" : "text-white/35"
                              }`}
                            >
                              {isCurrent && isPlaying
                                ? "▶"
                                : String(sIdx + 1).padStart(2, "0")}
                            </span>

                            <div className="min-w-0">
                              <p
                                className={`text-sm font-medium truncate ${
                                  isCurrent ? "text-[#1DB954]" : "text-white"
                                }`}
                              >
                                {skill.name}
                              </p>
                              <p className="text-xs text-white/45 truncate font-light">
                                {skill.context}
                              </p>
                            </div>
                          </div>

                          <Check
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isCurrent ? "text-[#1DB954]" : "text-white/20"
                            }`}
                          />
                        </div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Spotify Mini Player Bar */}
              <div className="px-5 sm:px-6 py-4 bg-[#070707] border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded bg-[#141414] border border-white/15 flex items-center justify-center shrink-0 font-display text-xs font-bold text-white">
                    {activeSkill.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-white truncate">
                      {activeSkill.name}
                    </p>
                    <p className="text-[11px] text-white/45 truncate">
                      {activePlaylist.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  <button
                    onClick={handlePrevSkill}
                    aria-label="Previous Skill"
                    className="text-white/55 hover:text-white transition-colors"
                  >
                    <SkipBack className="w-4 h-4 fill-current" />
                  </button>
                  <button
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? "Pause Skill" : "Play Skill"}
                    className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </button>
                  <button
                    onClick={handleNextSkill}
                    aria-label="Next Skill"
                    className="text-white/55 hover:text-white transition-colors"
                  >
                    <SkipForward className="w-4 h-4 fill-current" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
