"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { skillCategoriesData } from "@/data/skills";

interface FlatSkill {
  id: string;
  name: string;
  context: string;
  category: string;
  categoryIndex: number;
  groupIndex: number;
  itemIndex: number;
  notchCost: number;
  accent: string;
  ring: string;
  abbr: string;
}

interface SkillGroup {
  category: string;
  categoryIndex: number;
  accent: string;
  skills: FlatSkill[];
}

const CATEGORY_PALETTES: {
  accent: string;
  ring: string;
  cost: number;
}[] = [
  { accent: "#93c5fd", ring: "#60a5fa", cost: 2 }, // Programming Languages (Soul Blue)
  { accent: "#c4b5fd", ring: "#a78bfa", cost: 3 }, // Backend & Frameworks (Dream Violet)
  { accent: "#6ee7b7", ring: "#34d399", cost: 2 }, // Databases & ORM (Greenpath Jade)
  { accent: "#fca5a5", ring: "#f87171", cost: 3 }, // AI / ML (Grimm Crimson)
  { accent: "#fcd34d", ring: "#fbbf24", cost: 1 }, // Tools & DevOps (Pale Gold)
  { accent: "#e8e4dc", ring: "#cbd5e1", cost: 2 }, // Coursework & Fundamentals (Pure Ivory)
];

function makeAbbr(name: string): string {
  const words = name.replace(/[^a-zA-Z0-9+# ]/g, "").trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function CharmShellSvg({
  skill,
  size = "sm",
  equipped = false,
}: {
  skill: FlatSkill;
  size?: "sm" | "lg";
  equipped?: boolean;
}) {
  const dim = size === "lg" ? "w-28 h-28" : "w-11 h-11 sm:w-12 sm:h-12";
  const variant = skill.categoryIndex % 3;

  return (
    <div
      className={`relative ${dim} flex items-center justify-center select-none`}
    >
      {(equipped || size === "lg") && (
        <span
          className="absolute inset-1 rounded-full blur-md opacity-35 pointer-events-none"
          style={{ backgroundColor: skill.accent }}
        />
      )}

      <svg viewBox="0 0 64 64" className="w-full h-full relative z-10" fill="none">
        <circle
          cx="32"
          cy="32"
          r="27"
          fill="#0b0d13"
          stroke={equipped ? "#f2efe9" : skill.ring}
          strokeOpacity={equipped ? 0.95 : 0.7}
          strokeWidth="2.2"
        />
        <circle
          cx="32"
          cy="32"
          r="22"
          fill="#111520"
          stroke="#e8e4dc"
          strokeOpacity="0.25"
          strokeWidth="1"
          strokeDasharray={variant === 1 ? "3 2" : undefined}
        />

        {variant === 0 && (
          <polygon
            points="32,12 48,32 32,52 16,32"
            fill={skill.accent}
            fillOpacity="0.2"
            stroke={skill.accent}
            strokeWidth="1.4"
          />
        )}
        {variant === 1 && (
          <polygon
            points="32,11 50,23 43,47 21,47 14,23"
            fill={skill.accent}
            fillOpacity="0.2"
            stroke={skill.accent}
            strokeWidth="1.4"
          />
        )}
        {variant === 2 && (
          <circle
            cx="32"
            cy="32"
            r="14"
            fill={skill.accent}
            fillOpacity="0.2"
            stroke={skill.accent}
            strokeWidth="1.4"
          />
        )}

        <circle
          cx="32"
          cy="32"
          r="10"
          fill="#07090d"
          stroke={skill.accent}
          strokeWidth="1.3"
        />

        <circle cx="32" cy="7" r="1.6" fill="#f2efe9" fillOpacity="0.8" />
        <circle cx="32" cy="57" r="1.6" fill="#f2efe9" fillOpacity="0.8" />
        <circle cx="7" cy="32" r="1.6" fill="#f2efe9" fillOpacity="0.8" />
        <circle cx="57" cy="32" r="1.6" fill="#f2efe9" fillOpacity="0.8" />

        <text
          x="32"
          y="36"
          textAnchor="middle"
          fill="#f2efe9"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="monospace"
          letterSpacing="0.5"
        >
          {skill.abbr}
        </text>
      </svg>
    </div>
  );
}

function CharmCursorBracket() {
  return (
    <motion.div
      initial={{ opacity: 0.5, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.12, ease: "easeOut" }}
      className="absolute -inset-1.5 pointer-events-none z-20"
    >
      <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#f2efe9] drop-shadow-[0_0_6px_rgba(242,239,233,0.9)]" />
      <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#f2efe9] drop-shadow-[0_0_6px_rgba(242,239,233,0.9)]" />
      <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#f2efe9] drop-shadow-[0_0_6px_rgba(242,239,233,0.9)]" />
      <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#f2efe9] drop-shadow-[0_0_6px_rgba(242,239,233,0.9)]" />
    </motion.div>
  );
}

function FrameCornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 76V24C4 12 12 4 24 4H76"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M4 32C11 32 16 26 16 18C16 11 11 8 8 11C6 13 8 17 11 16"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M32 4C32 11 26 16 18 16"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export default function SkillsSection() {
  const { groups, allSkills } = useMemo(() => {
    const builtGroups: SkillGroup[] = [];
    const flat: FlatSkill[] = [];

    skillCategoriesData.forEach((cat, catIdx) => {
      const palette = CATEGORY_PALETTES[catIdx % CATEGORY_PALETTES.length];
      const groupSkills: FlatSkill[] = cat.skills.map((s, itemIdx) => {
        const item: FlatSkill = {
          id: `${catIdx}-${s.name}`,
          name: s.name,
          context: s.context,
          category: cat.category,
          categoryIndex: catIdx,
          groupIndex: catIdx,
          itemIndex: itemIdx,
          notchCost: palette.cost,
          accent: palette.accent,
          ring: palette.ring,
          abbr: makeAbbr(s.name),
        };
        flat.push(item);
        return item;
      });

      builtGroups.push({
        category: cat.category,
        categoryIndex: catIdx,
        accent: palette.accent,
        skills: groupSkills,
      });
    });

    return { groups: builtGroups, allSkills: flat };
  }, []);

  const [cursor, setCursor] = useState<{ groupIdx: number; itemIdx: number }>({
    groupIdx: 0,
    itemIdx: 0,
  });

  const [equippedIds, setEquippedIds] = useState<string[]>(() => {
    const preferred = ["Java", "Spring Boot", "PostgreSQL", "LangGraph", "Docker"];
    return allSkills
      .filter((s) => preferred.includes(s.name))
      .map((s) => s.id);
  });

  const sectionRef = useRef<HTMLElement>(null);
  const activeSkill =
    groups[cursor.groupIdx]?.skills[cursor.itemIdx] || allSkills[0];

  const toggleEquip = useCallback((id: string) => {
    setEquippedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const toggleCurrentEquip = useCallback(() => {
    setCursor((prev) => {
      const current = groups[prev.groupIdx]?.skills[prev.itemIdx];
      if (current) {
        toggleEquip(current.id);
      }
      return prev;
    });
  }, [groups, toggleEquip]);

  const moveCursor = useCallback(
    (deltaRow: number, deltaCol: number) => {
      setCursor((prev) => {
        const totalGroups = groups.length;
        if (deltaRow !== 0) {
          const nextGroupIdx =
            (prev.groupIdx + deltaRow + totalGroups) % totalGroups;
          const maxItem = groups[nextGroupIdx].skills.length - 1;
          return {
            groupIdx: nextGroupIdx,
            itemIdx: Math.min(prev.itemIdx, maxItem),
          };
        }

        if (deltaCol !== 0) {
          const currentGroup = groups[prev.groupIdx];
          const nextItem = prev.itemIdx + deltaCol;
          if (nextItem >= 0 && nextItem < currentGroup.skills.length) {
            return { groupIdx: prev.groupIdx, itemIdx: nextItem };
          }
          if (nextItem < 0) {
            const prevGroupIdx = (prev.groupIdx - 1 + totalGroups) % totalGroups;
            return {
              groupIdx: prevGroupIdx,
              itemIdx: groups[prevGroupIdx].skills.length - 1,
            };
          }
          const nextGroupIdx = (prev.groupIdx + 1) % totalGroups;
          return { groupIdx: nextGroupIdx, itemIdx: 0 };
        }

        return prev;
      });
    },
    [groups]
  );

  // Stable WASD + Arrow Key listener (never re-binds per keypress)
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

      const key = e.key.toLowerCase();
      if (key === "w") {
        moveCursor(-1, 0);
      } else if (key === "s") {
        moveCursor(1, 0);
      } else if (key === "a") {
        moveCursor(0, -1);
      } else if (key === "d") {
        moveCursor(0, 1);
      } else if (key === "e") {
        toggleCurrentEquip();
      } else if (
        sectionRef.current?.contains(document.activeElement) &&
        ["arrowup", "arrowdown", "arrowleft", "arrowright", "enter", " "].includes(
          key
        )
      ) {
        e.preventDefault();
        if (key === "arrowup") moveCursor(-1, 0);
        else if (key === "arrowdown") moveCursor(1, 0);
        else if (key === "arrowleft") moveCursor(0, -1);
        else if (key === "arrowright") moveCursor(0, 1);
        else if (key === "enter" || key === " ") {
          toggleCurrentEquip();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [moveCursor, toggleCurrentEquip]);

  const equippedSkills = allSkills.filter((s) => equippedIds.includes(s.id));
  const usedNotches = equippedSkills.reduce((sum, s) => sum + s.notchCost, 0);
  const maxNotches = 11;
  const isOvercharmed = usedNotches > maxNotches;

  return (
    <section
      ref={sectionRef}
      id="skills"
      tabIndex={-1}
      className="py-28 md:py-36 px-4 sm:px-6 md:px-12 bg-transparent border-t border-[#e8e4dc]/[0.08] focus:outline-none"
    >
      <div className="max-w-6xl mx-auto">
        {/* Hollow Knight Charms Screen Outer Frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#050608]/90 backdrop-blur-md border border-[#f2efe9]/25 px-5 py-8 sm:px-9 sm:py-10 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        >
          {/* Ornate Corner Flourishes */}
          <FrameCornerFlourish className="w-16 h-16 sm:w-20 sm:h-20 absolute -top-1 -left-1 text-[#f2efe9]" />
          <FrameCornerFlourish className="w-16 h-16 sm:w-20 sm:h-20 absolute -top-1 -right-1 scale-x-[-1] text-[#f2efe9]" />
          <FrameCornerFlourish className="w-16 h-16 sm:w-20 sm:h-20 absolute -bottom-1 -left-1 scale-y-[-1] text-[#f2efe9]" />
          <FrameCornerFlourish className="w-16 h-16 sm:w-20 sm:h-20 absolute -bottom-1 -right-1 rotate-180 text-[#f2efe9]" />

          {/* Side Diamond Ornaments */}
          <span className="hidden md:block absolute -left-2.5 top-1/2 -translate-y-1/2 text-sm text-[#f2efe9]">
            ❖
          </span>
          <span className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-sm text-[#f2efe9]">
            ❖
          </span>

          {/* Top Bar */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-full flex items-center justify-between text-[11px] font-sans tracking-wider text-[#e8e4dc]/60 mb-1 px-2">
              <span className="hidden sm:inline">04 / Inventory</span>
              <span className="font-display text-lg sm:text-xl tracking-[0.22em] text-[#f2efe9] uppercase mx-auto">
                Charms · Skills
              </span>
              <span className="hidden sm:inline font-mono text-[10px] tracking-[0.18em] text-[#dbeafe]/80">
                WASD TO MOVE
              </span>
            </div>

            <svg
              viewBox="0 0 420 20"
              className="w-64 sm:w-96 h-5 text-[#f2efe9]/80"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 10C70 10 140 4 195 10C202 12 206 16 210 16C214 16 218 12 225 10C280 4 350 10 408 10"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <circle cx="210" cy="10" r="2.2" fill="currentColor" />
            </svg>
          </div>

          {/* Main 2-Column Charms Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Side: Equipped Bar + Notches + Color-Grouped Shells */}
            <div className="lg:col-span-7 space-y-6">
              {/* Equipped Charms Row */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-display text-xs tracking-[0.26em] uppercase ${
                      isOvercharmed ? "text-[#c084fc]" : "text-[#e8e4dc]/75"
                    }`}
                  >
                    {isOvercharmed ? "Overcharmed" : "Equipped"}
                  </span>
                  <span className="text-[10px] font-mono text-[#e8e4dc]/45">
                    {equippedSkills.length} active
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 min-h-[52px]">
                  {equippedSkills.length > 0 ? (
                    equippedSkills.map((skill) => (
                      <button
                        key={`eq-${skill.id}`}
                        type="button"
                        onClick={() =>
                          setCursor({
                            groupIdx: skill.groupIndex,
                            itemIdx: skill.itemIndex,
                          })
                        }
                        title={`${skill.name} — Click to inspect`}
                        className="hover:scale-110 transition-transform focus:outline-none"
                      >
                        <CharmShellSvg skill={skill} size="sm" equipped />
                      </button>
                    ))
                  ) : (
                    <span className="text-xs font-sans text-[#e8e4dc]/40 italic">
                      No charms equipped. Press E or click Equip to bind a skill.
                    </span>
                  )}
                </div>
              </div>

              {/* Notches Row */}
              <div className="pb-5 border-b border-[#e8e4dc]/20">
                <span className="text-xs font-sans text-[#e8e4dc]/70 block mb-2.5">
                  Notches ({usedNotches}/{maxNotches})
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {Array.from({
                    length: Math.max(maxNotches, usedNotches),
                  }).map((_, nIdx) => {
                    const isFilled = nIdx < usedNotches;
                    const isExtra = nIdx >= maxNotches;
                    return (
                      <span
                        key={nIdx}
                        className={`w-3.5 h-3.5 rounded-full border transition-all duration-200 ${
                          isExtra
                            ? "bg-[#a855f7] border-[#d8b4fe] shadow-[0_0_10px_rgba(168,85,247,0.8)]"
                            : isFilled
                            ? "bg-[#e8e4dc] border-[#f2efe9] shadow-[0_0_8px_rgba(242,239,233,0.7)]"
                            : "bg-transparent border-[#e8e4dc]/30"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Color-Grouped Charm Shells with Small Subtitles Above Each Group */}
              <div className="space-y-5 pt-1">
                {groups.map((group) => {
                  const isActiveGroup = cursor.groupIdx === group.categoryIndex;
                  return (
                    <div key={group.category} className="space-y-2">
                      {/* Small Subtitle Above Color Group */}
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{
                            backgroundColor: group.accent,
                            boxShadow: isActiveGroup
                              ? `0 0 8px ${group.accent}`
                              : undefined,
                          }}
                        />
                        <span
                          className={`text-[10px] font-mono uppercase tracking-[0.2em] transition-colors ${
                            isActiveGroup
                              ? "text-[#f2efe9]"
                              : "text-[#e8e4dc]/50"
                          }`}
                        >
                          {group.category}
                        </span>
                        <span className="h-px flex-1 bg-[#e8e4dc]/[0.08]" />
                      </div>

                      {/* Shells Row for This Color Group */}
                      <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
                        {group.skills.map((skill) => {
                          const isFocused =
                            cursor.groupIdx === skill.groupIndex &&
                            cursor.itemIdx === skill.itemIndex;
                          const isEquipped = equippedIds.includes(skill.id);

                          return (
                            <button
                              key={skill.id}
                              type="button"
                              onClick={() =>
                                setCursor({
                                  groupIdx: skill.groupIndex,
                                  itemIdx: skill.itemIndex,
                                })
                              }
                              onDoubleClick={() => toggleEquip(skill.id)}
                              onMouseMove={(e) => {
                                if (
                                  Math.abs(e.movementX) > 0 ||
                                  Math.abs(e.movementY) > 0
                                ) {
                                  setCursor({
                                    groupIdx: skill.groupIndex,
                                    itemIdx: skill.itemIndex,
                                  });
                                }
                              }}
                              aria-label={`Inspect skill ${skill.name}`}
                              className={`relative flex items-center justify-center p-1 transition-transform duration-150 focus:outline-none ${
                                isFocused
                                  ? "scale-110 z-10"
                                  : "opacity-85 hover:opacity-100"
                              }`}
                            >
                              {isFocused && <CharmCursorBracket />}
                              <CharmShellSvg
                                skill={skill}
                                size="sm"
                                equipped={isEquipped}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Interactive On-Screen WASD Controls + Hint */}
              <div className="pt-3 border-t border-[#e8e4dc]/10 flex flex-wrap items-center justify-between gap-4 text-[10px] font-mono text-[#e8e4dc]/50">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveCursor(-1, 0)}
                    className="min-w-[34px] min-h-[34px] px-2.5 py-1.5 border border-[#e8e4dc]/20 hover:border-[#f2efe9] hover:text-[#f2efe9] active:bg-white/10 transition-colors"
                  >
                    W
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCursor(0, -1)}
                    className="min-w-[34px] min-h-[34px] px-2.5 py-1.5 border border-[#e8e4dc]/20 hover:border-[#f2efe9] hover:text-[#f2efe9] active:bg-white/10 transition-colors"
                  >
                    A
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCursor(1, 0)}
                    className="min-w-[34px] min-h-[34px] px-2.5 py-1.5 border border-[#e8e4dc]/20 hover:border-[#f2efe9] hover:text-[#f2efe9] active:bg-white/10 transition-colors"
                  >
                    S
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCursor(0, 1)}
                    className="min-w-[34px] min-h-[34px] px-2.5 py-1.5 border border-[#e8e4dc]/20 hover:border-[#f2efe9] hover:text-[#f2efe9] active:bg-white/10 transition-colors"
                  >
                    D
                  </button>
                  <span className="ml-2 uppercase tracking-wider">
                    Move over shells
                  </span>
                </div>

                <span className="uppercase tracking-wider">
                  [ E ] or Tap Equip
                </span>
              </div>
            </div>

            {/* Right Side (Top on Phone/iPad): Selected Charm Inspection Panel */}
            <div className="order-first lg:order-last lg:col-span-5 lg:border-l lg:border-[#e8e4dc]/15 lg:pl-8 pb-6 mb-2 border-b border-[#e8e4dc]/15 lg:border-b-0 lg:pb-0 lg:mb-0 flex flex-col justify-between min-h-[300px] lg:min-h-[380px] lg:sticky lg:top-28">
              <motion.div
                key={activeSkill.id}
                initial={{ opacity: 0.35, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.14, ease: "easeOut" }}
                className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-6 my-auto"
              >
                  <div className="w-full text-center">
                    <span
                      className="text-[10px] font-mono uppercase tracking-[0.24em] block mb-2"
                      style={{ color: activeSkill.accent }}
                    >
                      {activeSkill.category}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f2efe9] tracking-wide">
                      {activeSkill.name}
                    </h3>

                    {/* Cost Notches */}
                    <div className="mt-3 flex items-center justify-center gap-2 text-xs font-sans text-[#e8e4dc]/70">
                      <span>Cost</span>
                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: activeSkill.notchCost }).map(
                          (_, cIdx) => (
                            <span
                              key={cIdx}
                              className="w-2.5 h-2.5 rounded-full bg-[#e8e4dc] shadow-[0_0_6px_rgba(242,239,233,0.75)]"
                            />
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Large Charm Shell Centerpiece */}
                  <div className="w-full flex justify-center py-2">
                    <CharmShellSvg
                      skill={activeSkill}
                      size="lg"
                      equipped={equippedIds.includes(activeSkill.id)}
                    />
                  </div>

                  {/* Lore / Skill Context */}
                  <p className="text-base sm:text-lg text-[#e8e4dc]/85 font-sans leading-relaxed text-center lg:text-left">
                    {activeSkill.context}
                  </p>

                  {/* Equip Action */}
                  <div className="w-full flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => toggleEquip(activeSkill.id)}
                      className={`px-6 py-2.5 text-xs font-display tracking-[0.22em] uppercase border transition-all duration-200 ${
                        equippedIds.includes(activeSkill.id)
                          ? "bg-[#f2efe9] text-[#050608] border-[#f2efe9]"
                          : "bg-transparent text-[#f2efe9] border-[#e8e4dc]/35 hover:border-[#f2efe9]"
                      }`}
                    >
                      {equippedIds.includes(activeSkill.id)
                        ? "Equipped"
                        : "Equip Charm"}
                    </button>
                  </div>
                </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
