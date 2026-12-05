"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { getAssetPath } from "@/lib/utils";

export default function ProjectsSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const [isPointerInside, setIsPointerInside] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);

  const selectedIndex = projectsData.findIndex((p) => p.id === selectedId);
  const selectedProject =
    selectedIndex >= 0 ? projectsData[selectedIndex] : null;

  const handleOpen = useCallback((id: string, idx: number) => {
    setFocusedIndex(idx);
    setSelectedId(id);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedId(null);
  }, []);

  const handleStep = useCallback(
    (dir: -1 | 1) => {
      if (selectedIndex >= 0) {
        const nextIdx =
          (selectedIndex + dir + projectsData.length) % projectsData.length;
        setFocusedIndex(nextIdx);
        setSelectedId(projectsData[nextIdx].id);
      } else {
        setFocusedIndex(
          (prev) => (prev + dir + projectsData.length) % projectsData.length
        );
      }
    },
    [selectedIndex]
  );

  // Left / Right arrow keys to move within projects (both grid & expanded view)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      const isFocusedWithin =
        sectionRef.current?.contains(document.activeElement) ?? false;

      // Active whenever a project is expanded OR user is interacting with Projects
      if (!selectedProject && !isPointerInside && !isFocusedWithin) {
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleStep(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleStep(1);
      } else if (e.key === "Enter" && !selectedProject && (isPointerInside || isFocusedWithin)) {
        const targetProj = projectsData[focusedIndex];
        if (targetProj) {
          e.preventDefault();
          handleOpen(targetProj.id, focusedIndex);
        }
      } else if (e.key === "Escape" && selectedProject) {
        e.preventDefault();
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    selectedProject,
    isPointerInside,
    focusedIndex,
    handleStep,
    handleOpen,
    handleClose,
  ]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      tabIndex={-1}
      onMouseEnter={() => setIsPointerInside(true)}
      onMouseLeave={() => setIsPointerInside(false)}
      className="py-28 md:py-36 px-6 md:px-12 bg-transparent border-t border-[#e8e4dc]/[0.08] focus:outline-none"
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
            <span className="text-[11px] font-display tracking-[0.28em] text-[#e8e4dc]/55 uppercase block mb-3">
              03 / Projects
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-[#f2efe9] uppercase">
              Selected Works
            </h2>
          </div>

          <span className="text-[11px] font-mono tracking-[0.18em] text-[#e8e4dc]/45 uppercase">
            {selectedProject
              ? "[ ← → ] Switch · [ ESC ] Return"
              : "[ ← → ] Navigate · Click to Inspect"}
          </span>
        </motion.div>

        {/* Synchronized Transition Container */}
        <div className="min-h-[360px] lg:min-h-[500px]">
          <AnimatePresence mode="wait">
            {!selectedProject ? (
              /* Default Grid: All 4 Vertical Split Cards */
              <motion.div
                key="projects-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
              >
                {projectsData.map((project, idx) => {
                  const indexLabel = String(idx + 1).padStart(2, "0");
                  const isFocused = idx === focusedIndex;

                  return (
                    <motion.button
                      key={project.id}
                      type="button"
                      onClick={() => handleOpen(project.id, idx)}
                      onMouseEnter={() => setFocusedIndex(idx)}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                      className={`relative text-left overflow-hidden h-[400px] sm:h-[450px] lg:h-[500px] border transition-all duration-300 group focus:outline-none ${
                        isFocused
                          ? "border-[#f2efe9]/80 shadow-[0_0_24px_rgba(219,234,254,0.12)]"
                          : "border-[#e8e4dc]/20 hover:border-[#f2efe9]/70"
                      }`}
                    >
                      <img
                        src={getAssetPath(project.coverImage)}
                        alt={`${project.name} vertical artwork`}
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Black overlay so text remains clearly visible */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/35 group-hover:via-black/50 transition-colors duration-300" />

                      {/* Inner ornate hairline */}
                      <div className="absolute inset-2 border border-[#e8e4dc]/15 pointer-events-none" />

                      <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-mono tracking-[0.22em] text-[#e8e4dc]/75">
                            {indexLabel}
                          </span>
                          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#e8e4dc]/60">
                            {project.year}
                          </span>
                        </div>

                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#e8e4dc]/65 block mb-1.5">
                            {project.categories.slice(0, 2).join(" · ")}
                          </span>

                          <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wider text-[#f2efe9] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                            {project.name}
                          </h3>

                          <p className="mt-2 text-xs text-[#e8e4dc]/75 font-sans line-clamp-2 leading-relaxed">
                            {project.tagline}
                          </p>

                          <div className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-mono tracking-[0.2em] uppercase text-[#e8e4dc]/65 group-hover:text-[#f2efe9] transition-colors">
                            <span>Read Lore</span>
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </motion.div>
            ) : (
              /* Expanded View */
              <motion.div
                key={`expanded-${selectedProject.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col lg:flex-row gap-5 items-stretch"
              >
                {/* Selected Vertical Card */}
                <motion.button
                  type="button"
                  onClick={handleClose}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  aria-label={`Close ${selectedProject.name}`}
                  className="relative w-full lg:w-[280px] xl:w-[300px] shrink-0 h-[280px] sm:h-[340px] lg:h-[500px] text-left overflow-hidden border border-[#f2efe9]/80 shadow-[0_0_32px_rgba(219,234,254,0.16)] group focus:outline-none"
                >
                  <img
                    src={getAssetPath(selectedProject.coverImage)}
                    alt={`${selectedProject.name} vertical artwork`}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/30" />
                  <div className="absolute inset-2 border border-[#e8e4dc]/20 pointer-events-none" />

                  <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono tracking-[0.22em] text-[#e8e4dc]/80">
                        {String(selectedIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#e8e4dc]/70">
                        {selectedProject.year}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#e8e4dc]/70 block mb-1.5">
                        {selectedProject.categories.slice(0, 2).join(" · ")}
                      </span>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-wider text-[#f2efe9]">
                        {selectedProject.name}
                      </h3>
                      <p className="mt-2 text-[10px] font-mono tracking-[0.2em] uppercase text-[#dbeafe]/80">
                        [ Click to Return ]
                      </p>
                    </div>
                  </div>
                </motion.button>

                {/* Description Box Expanding to the Right */}
                <motion.div
                  initial={{ opacity: 0, x: -24, scaleX: 0.94 }}
                  animate={{ opacity: 1, x: 0, scaleX: 1 }}
                  exit={{ opacity: 0, x: -16, scaleX: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  className="flex-1 min-w-0 bg-[#080a0e]/90 backdrop-blur-md border border-[#e8e4dc]/25 p-6 sm:p-8 lg:min-h-[500px] flex flex-col justify-between space-y-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 pb-4 mb-6 border-b border-[#e8e4dc]/12">
                      <div>
                        <span className="text-[10px] font-mono tracking-[0.24em] text-[#e8e4dc]/50 uppercase block mb-1">
                          {`${String(selectedIndex + 1).padStart(2, "0")} // ${selectedProject.categories.join(" · ")}`}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#f2efe9]">
                          {selectedProject.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStep(-1)}
                          aria-label="Previous project"
                          className="p-1.5 border border-[#e8e4dc]/20 text-[#e8e4dc]/60 hover:text-[#f2efe9] hover:border-[#f2efe9] transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStep(1)}
                          aria-label="Next project"
                          className="p-1.5 border border-[#e8e4dc]/20 text-[#e8e4dc]/60 hover:text-[#f2efe9] hover:border-[#f2efe9] transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={handleClose}
                          aria-label="Close project details"
                          className="p-1.5 border border-[#e8e4dc]/20 text-[#e8e4dc]/60 hover:text-[#f2efe9] hover:border-[#f2efe9] transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-base sm:text-lg text-[#f2efe9]/90 font-sans leading-relaxed mb-5">
                      {selectedProject.overview}
                    </p>

                    {selectedProject.architecture && (
                      <p className="text-sm sm:text-base text-[#e8e4dc]/70 font-sans leading-relaxed mb-5 border-l-2 border-[#e8e4dc]/25 pl-4">
                        {selectedProject.architecture}
                      </p>
                    )}

                    {selectedProject.features && (
                      <ul className="space-y-2 text-sm sm:text-base text-[#e8e4dc]/75 font-sans">
                        {selectedProject.features.slice(0, 3).map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2.5">
                            <span className="text-[#dbeafe]/65 text-xs mt-1.5">
                              ◆
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-5 border-t border-[#e8e4dc]/12 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2.5 py-1 bg-[#050608]/85 border border-[#e8e4dc]/15 text-[#e8e4dc]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {selectedProject.githubUrl && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#e8e4dc]/25 hover:border-[#f2efe9] text-xs font-mono uppercase tracking-[0.18em] text-[#f2efe9] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f2efe9] hover:bg-white text-[#050608] text-xs font-mono font-semibold uppercase tracking-[0.18em] transition-colors"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
