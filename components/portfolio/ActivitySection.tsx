"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { Github, Code2, RefreshCw, ExternalLink } from "lucide-react";
import {
  fetchGithubContributions,
  fetchGithubStats,
  ContributionDay,
  GithubStats,
} from "@/services/githubService";
import {
  fetchLeetCodeProfile,
  LeetCodeProfileData,
} from "@/services/leetcodeService";
import { bioData } from "@/data/bio";

function groupIntoWeeks(days: ContributionDay[]): ContributionDay[][] {
  if (!days || days.length === 0) return [];
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

function getMonthLabels(weeks: ContributionDay[][]): { label: string; colIndex: number }[] {
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const labels: { label: string; colIndex: number }[] = [];
  let lastMonth = -1;

  weeks.forEach((week, colIndex) => {
    const firstDay = week[0];
    if (!firstDay?.date) return;
    const month = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth();
    if (month !== lastMonth) {
      labels.push({ label: monthNames[month], colIndex });
      lastMonth = month;
    }
  });

  return labels;
}

function githubCellTone(level: number): string {
  switch (level) {
    case 4:
      return "bg-[#39d353]";
    case 3:
      return "bg-[#26a641]";
    case 2:
      return "bg-[#006d32]";
    case 1:
      return "bg-[#0e4429]";
    default:
      return "bg-white/[0.05]";
  }
}

function leetcodeCellTone(level: number): string {
  switch (level) {
    case 4:
      return "bg-[#fde047]";
    case 3:
      return "bg-[#eab308]";
    case 2:
      return "bg-[#a16207]";
    case 1:
      return "bg-[#422006]";
    default:
      return "bg-white/[0.05]";
  }
}

export default function ActivitySection() {
  const [githubStats, setGithubStats] = useState<GithubStats | null>(null);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalContributions, setTotalContributions] = useState<number>(0);
  const [ghLive, setGhLive] = useState<boolean>(false);

  const [leetcodeStats, setLeetcodeStats] = useState<LeetCodeProfileData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [lastSynced, setLastSynced] = useState<string>("");

  const [hoveredGh, setHoveredGh] = useState<ContributionDay | null>(null);
  const [hoveredLc, setHoveredLc] = useState<ContributionDay | null>(null);

  const loadLiveActivity = useCallback(async (isManual = false) => {
    if (isManual) setSyncing(true);
    try {
      const [ghContribs, ghStats, lcStats] = await Promise.all([
        fetchGithubContributions("SaiAmirthesh"),
        fetchGithubStats("SaiAmirthesh"),
        fetchLeetCodeProfile("SaiAmirthesh"),
      ]);

      setContributions(ghContribs.contributions);
      setTotalContributions(ghContribs.total);
      setGhLive(ghContribs.isLive);
      setGithubStats(ghStats);
      setLeetcodeStats(lcStats);
      setLastSynced(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    } catch (err) {
      console.error("Failed to sync activity:", err);
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  }, []);

  // Fetch fresh real-time data on every page load + re-sync if date rolls over or tab becomes visible on a new day
  useEffect(() => {
    let mounted = true;
    let lastLoadedDate = new Date().toISOString().slice(0, 10);

    if (mounted) {
      loadLiveActivity(false);
    }

    const checkDailyRefresh = () => {
      const today = new Date().toISOString().slice(0, 10);
      if (today !== lastLoadedDate) {
        lastLoadedDate = today;
        loadLiveActivity(false);
      }
    };

    const dailyInterval = setInterval(checkDailyRefresh, 60 * 60 * 1000);
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        checkDailyRefresh();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      mounted = false;
      clearInterval(dailyInterval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [loadLiveActivity]);

  const ghWeeks = useMemo(() => groupIntoWeeks(contributions), [contributions]);
  const ghMonths = useMemo(() => getMonthLabels(ghWeeks), [ghWeeks]);

  const lcWeeks = useMemo(
    () => groupIntoWeeks(leetcodeStats?.heatmap || []),
    [leetcodeStats]
  );
  const lcMonths = useMemo(() => getMonthLabels(lcWeeks), [lcWeeks]);

  return (
    <section
      id="activity"
      className="py-28 md:py-36 px-6 md:px-12 bg-transparent border-t border-[#e8e4dc]/[0.08]"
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
              05 / Activity
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Live Heatmaps
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono tracking-[0.18em] text-white/40 uppercase flex items-center gap-2">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  ghLive || leetcodeStats?.isLive ? "bg-[#1DB954]" : "bg-white/30"
                }`}
              />
              {lastSynced ? `Synced ${lastSynced}` : "Syncing live..."}
            </span>

            <button
              onClick={() => loadLiveActivity(true)}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-[0.18em] uppercase text-white/60 hover:text-white border border-white/15 hover:border-white/40 px-3 py-1.5 rounded transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${syncing ? "animate-spin" : ""}`} />
              <span>{syncing ? "Syncing" : "Refresh"}</span>
            </button>
          </div>
        </motion.div>

        <div className="space-y-8">
          {/* 1. GITHUB REAL-TIME HEATMAP */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="bg-[#07090d]/92 border border-[#e8e4dc]/14 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
              <div className="flex items-center gap-3">
                <Github className="w-5 h-5 text-white" />
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    GitHub Contributions
                  </h3>
                  <p className="text-xs font-mono text-white/40">
                    @SaiAmirthesh · Real-time last 12 months
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs font-mono">
                <div>
                  <span className="text-white/40 block text-[10px] uppercase">
                    Contributions
                  </span>
                  <span className="text-base font-bold text-white">
                    {loading ? "—" : totalContributions}
                  </span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px] uppercase">
                    Repositories
                  </span>
                  <span className="text-base font-bold text-white">
                    {githubStats?.publicRepos ?? "—"}
                  </span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px] uppercase">
                    Followers
                  </span>
                  <span className="text-base font-bold text-white">
                    {githubStats?.followers ?? "—"}
                  </span>
                </div>
                <a
                  href={bioData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/60 hover:text-white transition-colors"
                >
                  <span>Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Heatmap Grid */}
            <div className="overflow-x-auto overscroll-x-contain pb-2">
              <div className="min-w-[720px] [contain:layout_paint]">
                {/* Month labels */}
                <div className="relative h-4 mb-2 text-[10px] font-mono text-white/35">
                  {ghMonths.map((m, idx) => (
                    <span
                      key={`${m.label}-${idx}`}
                      style={{ left: `${(m.colIndex / Math.max(ghWeeks.length, 1)) * 100}%` }}
                      className="absolute top-0"
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                {ghWeeks.length > 0 ? (
                  <div
                    className="flex gap-[3px]"
                    onMouseLeave={() => setHoveredGh(null)}
                  >
                    {ghWeeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px] flex-1">
                        {week.map((day) => (
                          <div
                            key={day.date}
                            onMouseEnter={() => setHoveredGh(day)}
                            onClick={() => setHoveredGh(day)}
                            className={`aspect-square w-full min-w-[10px] rounded-[2px] cursor-pointer hover:ring-1 hover:ring-[#39d353] ${githubCellTone(
                              day.level
                            )}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-28 flex items-center justify-center text-xs font-mono text-white/35 border border-dashed border-white/10 rounded-lg">
                    {loading ? "Loading live GitHub contributions..." : "GitHub contribution grid unavailable offline."}
                  </div>
                )}
              </div>
            </div>

            {/* Footer & Hover Inspection */}
            <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-white/45">
              <span>
                {hoveredGh
                  ? `${hoveredGh.count} contribution${hoveredGh.count === 1 ? "" : "s"} on ${hoveredGh.date}`
                  : "Hover any cell to inspect daily GitHub commits"}
              </span>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px]">Less</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    className={`w-2.5 h-2.5 rounded-[2px] ${githubCellTone(lvl)}`}
                  />
                ))}
                <span className="text-[10px]">More</span>
              </div>
            </div>
          </motion.div>

          {/* 2. LEETCODE REAL-TIME HEATMAP */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="bg-[#07090d]/92 border border-[#e8e4dc]/14 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
              <div className="flex items-center gap-3">
                <Code2 className="w-5 h-5 text-white" />
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    LeetCode Submissions
                  </h3>
                  <p className="text-xs font-mono text-white/40">
                    @SaiAmirthesh · Live submission calendar &amp; contest stats
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs font-mono">
                <div>
                  <span className="text-white/40 block text-[10px] uppercase">
                    Solved
                  </span>
                  <span className="text-base font-bold text-white">
                    {leetcodeStats?.totalSolved ?? "—"}
                  </span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px] uppercase">
                    E / M / H
                  </span>
                  <span className="text-sm font-medium text-white/80">
                    {leetcodeStats
                      ? `${leetcodeStats.easySolved} / ${leetcodeStats.mediumSolved} / ${leetcodeStats.hardSolved}`
                      : "—"}
                  </span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px] uppercase">
                    Rating
                  </span>
                  <span className="text-base font-bold text-white">
                    {leetcodeStats?.contestRating ?? "—"}
                  </span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px] uppercase">
                    Active Days
                  </span>
                  <span className="text-base font-bold text-white">
                    {leetcodeStats?.totalActiveDays ?? "—"}
                  </span>
                </div>
                <a
                  href={bioData.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/60 hover:text-white transition-colors"
                >
                  <span>Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Heatmap Grid */}
            <div className="overflow-x-auto overscroll-x-contain pb-2">
              <div className="min-w-[720px] [contain:layout_paint]">
                <div className="relative h-4 mb-2 text-[10px] font-mono text-white/35">
                  {lcMonths.map((m, idx) => (
                    <span
                      key={`${m.label}-${idx}`}
                      style={{ left: `${(m.colIndex / Math.max(lcWeeks.length, 1)) * 100}%` }}
                      className="absolute top-0"
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                {lcWeeks.length > 0 ? (
                  <div
                    className="flex gap-[3px]"
                    onMouseLeave={() => setHoveredLc(null)}
                  >
                    {lcWeeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px] flex-1">
                        {week.map((day) => (
                          <div
                            key={day.date}
                            onMouseEnter={() => setHoveredLc(day)}
                            onClick={() => setHoveredLc(day)}
                            className={`aspect-square w-full min-w-[10px] rounded-[2px] cursor-pointer hover:ring-1 hover:ring-[#fde047] ${leetcodeCellTone(
                              day.level
                            )}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-28 flex items-center justify-center text-xs font-mono text-white/35 border border-dashed border-white/10 rounded-lg">
                    Loading live LeetCode submission calendar...
                  </div>
                )}
              </div>
            </div>

            {/* Footer & Hover Inspection */}
            <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-white/45">
              <span>
                {hoveredLc
                  ? `${hoveredLc.count} submission${hoveredLc.count === 1 ? "" : "s"} on ${hoveredLc.date}`
                  : leetcodeStats
                  ? `${leetcodeStats.totalSubmissionsLastYear} submissions in the past year · Streak: ${leetcodeStats.currentStreak}d`
                  : "Hover any cell to inspect daily LeetCode submissions"}
              </span>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px]">Less</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    className={`w-2.5 h-2.5 rounded-[2px] ${leetcodeCellTone(lvl)}`}
                  />
                ))}
                <span className="text-[10px]">More</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
