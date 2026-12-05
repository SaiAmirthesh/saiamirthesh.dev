"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Heart,
  Github,
  ExternalLink,
  Clock,
  Disc3,
} from "lucide-react";
import { projectsData, Project } from "@/data/projects";

function ProjectCoverArt({
  project,
  size = "lg",
}: {
  project: Project;
  size?: "sm" | "lg";
}) {
  const monogram = project.name.slice(0, 2).toUpperCase();

  if (size === "sm") {
    return (
      <div className="w-10 h-10 rounded bg-[#141414] border border-white/15 flex items-center justify-center shrink-0 font-display text-xs font-bold tracking-tight text-white/85">
        {monogram}
      </div>
    );
  }

  return (
    <div className="w-full aspect-square max-w-[240px] mx-auto lg:mx-0 rounded-xl bg-gradient-to-br from-[#181818] via-[#0c0c0c] to-[#050505] border border-white/15 p-5 flex flex-col justify-between relative overflow-hidden select-none">
      {/* Minimalist geometric lines */}
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full border border-white/[0.06]" />
      <div className="absolute -right-2 -top-2 w-20 h-20 rounded-full border border-white/[0.09]" />

      <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.22em] text-white/40 uppercase z-10">
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>

      <div className="z-10 my-auto">
        <span className="font-display text-4xl sm:text-5xl font-bold tracking-tighter text-white block">
          {monogram}
        </span>
      </div>

      <div className="z-10 flex items-center justify-between border-t border-white/10 pt-3">
        <span className="text-[11px] font-mono text-white/60 truncate">
          {project.name}
        </span>
        <Disc3 className="w-3.5 h-3.5 text-white/40 shrink-0" />
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(34);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({
    expenseos: true,
    nirvana: true,
  });

  const activeProject = projectsData[activeIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) => (idx + 1) % projectsData.length);
          return 0;
        }
        return prev + 0.8;
      });
    }, 300);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleSelectTrack = (index: number) => {
    if (index === activeIndex) {
      setIsPlaying((p) => !p);
    } else {
      setActiveIndex(index);
      setProgress(0);
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    setActiveIndex((idx) => (idx - 1 + projectsData.length) % projectsData.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleNext = () => {
    setActiveIndex((idx) => (idx + 1) % projectsData.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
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
              03 / Projects
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Selected Discography
            </h2>
          </div>

          <span className="text-[11px] font-mono tracking-[0.18em] text-white/40 uppercase">
            {projectsData.length} Tracks · Sai Amirthesh
          </span>
        </motion.div>

        {/* Spotify-style Player + Tracklist Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Tracklist (7 cols) */}
          <div className="lg:col-span-7 bg-[#0a0a0a] border border-white/[0.09] rounded-2xl overflow-hidden">
            {/* Playlist Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-white/[0.07] flex items-center justify-between text-[10px] font-mono tracking-[0.2em] text-white/35 uppercase">
              <div className="flex items-center gap-4">
                <span className="w-5 text-center">#</span>
                <span>Title</span>
              </div>
              <div className="flex items-center gap-8">
                <span className="hidden sm:inline">Domain</span>
                <Clock className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Track Rows */}
            <div className="divide-y divide-white/[0.05]">
              {projectsData.map((project, idx) => {
                const isActive = idx === activeIndex;
                const isLiked = !!likedIds[project.id];

                return (
                  <div
                    key={project.id}
                    onClick={() => handleSelectTrack(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectTrack(idx);
                      }
                    }}
                    className={`px-5 sm:px-6 py-4 flex items-center justify-between gap-4 cursor-pointer transition-colors duration-150 group ${
                      isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      {/* Track number / Equalizer */}
                      <div className="w-5 flex items-center justify-center shrink-0">
                        {isActive && isPlaying ? (
                          <div className="flex items-end gap-[2px] h-3">
                            <span className="w-[2px] bg-[#1DB954] animate-[pulse_0.8s_ease-in-out_infinite] h-3" />
                            <span className="w-[2px] bg-[#1DB954] animate-[pulse_1.1s_ease-in-out_infinite] h-2" />
                            <span className="w-[2px] bg-[#1DB954] animate-[pulse_0.7s_ease-in-out_infinite] h-2.5" />
                          </div>
                        ) : (
                          <span
                            className={`text-xs font-mono ${
                              isActive ? "text-[#1DB954]" : "text-white/40 group-hover:text-white"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        )}
                      </div>

                      <ProjectCoverArt project={project} size="sm" />

                      <div className="min-w-0">
                        <p
                          className={`text-sm sm:text-base font-medium truncate ${
                            isActive ? "text-[#1DB954]" : "text-white"
                          }`}
                        >
                          {project.name}
                        </p>
                        <p className="text-xs text-white/45 truncate mt-0.5">
                          Sai Amirthesh · {project.technologies.slice(0, 3).join(", ")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 shrink-0">
                      <span className="hidden sm:inline text-xs text-white/40 font-light">
                        {project.album}
                      </span>

                      <button
                        onClick={(e) => toggleLike(project.id, e)}
                        aria-label={`Like ${project.name}`}
                        className="p-1 text-white/30 hover:text-white transition-colors"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            isLiked ? "fill-[#1DB954] text-[#1DB954]" : ""
                          }`}
                        />
                      </button>

                      <span className="text-xs font-mono text-white/40 w-10 text-right">
                        {project.duration}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Active Track Liner Notes / Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="p-5 sm:p-6 bg-[#070707] border-t border-white/[0.08] space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-[0.22em] text-white/40 uppercase">
                    Track Notes — {activeProject.name}
                  </span>
                  <span className="text-[10px] font-mono text-white/35">
                    {activeProject.categories.join(" / ")}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                  {activeProject.overview}
                </p>

                {activeProject.features && (
                  <ul className="space-y-1.5 text-xs text-white/55 font-light">
                    {activeProject.features.slice(0, 3).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <span className="text-white/35 mt-0.5">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-white/65"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Spotify Now Playing Card (5 cols) */}
          <div className="lg:col-span-5 bg-[#0c0c0c] border border-white/[0.1] rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.22em] text-white/40 uppercase">
              <span>Now Playing</span>
              <span>Track {String(activeIndex + 1).padStart(2, "0")} / 0{projectsData.length}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <ProjectCoverArt project={activeProject} size="lg" />

                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight truncate">
                      {activeProject.name}
                    </h3>
                    <p className="text-xs text-white/50 mt-1 line-clamp-2 font-light">
                      {activeProject.tagline}
                    </p>
                  </div>

                  <button
                    onClick={() => toggleLike(activeProject.id)}
                    aria-label="Toggle favorite project"
                    className="p-1.5 text-white/40 hover:text-white transition-colors shrink-0"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        likedIds[activeProject.id]
                          ? "fill-[#1DB954] text-[#1DB954]"
                          : ""
                      }`}
                    />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Scrubber Bar */}
            <div className="space-y-2">
              <div
                className="h-1 w-full bg-white/15 rounded-full overflow-hidden cursor-pointer"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = Math.max(
                    0,
                    Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)
                  );
                  setProgress(pct);
                }}
              >
                <div
                  className="h-full bg-white rounded-full transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-white/35">
                <span>
                  {`0${Math.floor((progress / 100) * 3)}:${String(
                    Math.floor(((progress / 100) * 210) % 60)
                  ).padStart(2, "0")}`}
                </span>
                <span>{activeProject.duration}</span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center justify-center gap-6">
              <button
                onClick={handlePrev}
                aria-label="Previous Project"
                className="text-white/60 hover:text-white transition-colors p-2"
              >
                <SkipBack className="w-5 h-5 fill-current" />
              </button>

              <button
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="w-12 h-12 rounded-full bg-white text-black hover:scale-105 transition-transform flex items-center justify-center"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>

              <button
                onClick={handleNext}
                aria-label="Next Project"
                className="text-white/60 hover:text-white transition-colors p-2"
              >
                <SkipForward className="w-5 h-5 fill-current" />
              </button>
            </div>

            {/* External Repository / Live Links */}
            <div className="pt-4 border-t border-white/[0.08] flex items-center gap-3">
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
              )}
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#1DB954] hover:bg-[#1ed760] text-black text-xs font-semibold transition-colors"
                >
                  <span>Live App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
