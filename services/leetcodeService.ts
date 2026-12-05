import { getAssetPath } from "@/lib/utils";
import type { ContributionDay } from "@/services/githubService";

export interface LeetCodeProfileData {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalQuestions: number;
  ranking: number;
  contestRating: number;
  topPercentage: number;
  totalActiveDays: number;
  totalSubmissionsLastYear: number;
  currentStreak: number;
  heatmap: ContributionDay[];
  fetchedAt: string;
  isLive: boolean;
}

function getLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 7) return 3;
  return 4;
}

function buildHeatmapFromCalendar(
  rawCalendar: Record<string, number> | string | undefined | null
): {
  heatmap: ContributionDay[];
  totalActiveDays: number;
  totalSubmissionsLastYear: number;
  currentStreak: number;
} {
  let calendarObj: Record<string, number> = {};

  if (typeof rawCalendar === "string") {
    try {
      calendarObj = JSON.parse(rawCalendar);
    } catch {
      calendarObj = {};
    }
  } else if (rawCalendar && typeof rawCalendar === "object") {
    calendarObj = rawCalendar;
  }

  // Normalize Unix epoch seconds (UTC midnight) to YYYY-MM-DD
  const countsByDate = new Map<string, number>();
  for (const [epochStr, count] of Object.entries(calendarObj)) {
    const epochNum = Number(epochStr);
    if (!Number.isFinite(epochNum)) continue;
    const isoDate = new Date(epochNum * 1000).toISOString().slice(0, 10);
    countsByDate.set(isoDate, (countsByDate.get(isoDate) || 0) + Number(count || 0));
  }

  // Build 365 days ending today (UTC)
  const today = new Date();
  const endUtc = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())
  );
  const startUtc = new Date(endUtc);
  startUtc.setUTCDate(startUtc.getUTCDate() - 364);

  // Align start back to Sunday so columns represent Sun..Sat weeks cleanly
  const startDayOfWeek = startUtc.getUTCDay();
  startUtc.setUTCDate(startUtc.getUTCDate() - startDayOfWeek);

  const heatmap: ContributionDay[] = [];
  let totalActiveDays = 0;
  let totalSubmissionsLastYear = 0;

  const cursor = new Date(startUtc);
  while (cursor <= endUtc) {
    const dateStr = cursor.toISOString().slice(0, 10);
    const count = countsByDate.get(dateStr) || 0;
    if (count > 0) {
      totalActiveDays += 1;
      totalSubmissionsLastYear += count;
    }
    heatmap.push({
      date: dateStr,
      count,
      level: getLevel(count),
    });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  // Compute current streak ending today or yesterday
  let currentStreak = 0;
  for (let i = heatmap.length - 1; i >= 0; i--) {
    if (heatmap[i].count > 0) {
      currentStreak += 1;
    } else if (i === heatmap.length - 1) {
      // Allow today to have 0 submissions yet if yesterday had submissions
      continue;
    } else {
      break;
    }
  }

  return { heatmap, totalActiveDays, totalSubmissionsLastYear, currentStreak };
}

const FALLBACK_LEETCODE: LeetCodeProfileData = {
  username: "SaiAmirthesh",
  totalSolved: 697,
  easySolved: 333,
  mediumSolved: 310,
  hardSolved: 54,
  totalQuestions: 3500,
  ranking: 103596,
  contestRating: 1648,
  topPercentage: 18.9,
  totalActiveDays: 0,
  totalSubmissionsLastYear: 0,
  currentStreak: 0,
  heatmap: buildHeatmapFromCalendar(null).heatmap,
  fetchedAt: new Date().toISOString(),
  isLive: false,
};

export async function fetchLeetCodeProfile(
  username: string = "SaiAmirthesh"
): Promise<LeetCodeProfileData> {
  const bust = Date.now();

  let solvedData: {
    totalSolved?: number;
    easySolved?: number;
    mediumSolved?: number;
    hardSolved?: number;
    totalQuestions?: number;
    ranking?: number;
    submissionCalendar?: Record<string, number> | string;
  } | null = null;

  let contestData: {
    contestRating?: number;
    contestTopPercentage?: number;
  } | null = null;

  // 1. Live CORS-enabled LeetCode endpoints (works both on static GitHub Pages & localhost)
  const profileEndpoints = [
    `https://leetcode-api-faisalshohag.vercel.app/${username}?_t=${bust}`,
    `https://alfa-leetcode-api.onrender.com/userProfile/${username}?_t=${bust}`,
  ];

  const [profileResult, contestResult] = await Promise.all([
    (async () => {
      for (const url of profileEndpoints) {
        try {
          const res = await fetch(url, { cache: "no-store" });
          if (res.ok) {
            const data = await res.json();
            if (data && (data.totalSolved !== undefined || data.submissionCalendar)) {
              return data;
            }
          }
        } catch {
          // try next
        }
      }
      return null;
    })(),
    (async () => {
      try {
        const res = await fetch(
          `https://alfa-leetcode-api.onrender.com/${username}/contest?_t=${bust}`,
          { cache: "no-store" }
        );
        if (res.ok) {
          return await res.json();
        }
      } catch {
        // ignore
      }
      return null;
    })(),
  ]);

  solvedData = profileResult;
  contestData = contestResult;

  // 2. Fallback to local /api/leetcode if external endpoints failed
  if (!solvedData) {
    try {
      const localRes = await fetch(getAssetPath("/api/leetcode"), {
        cache: "no-store",
      });
      if (localRes.ok) {
        const gqlData = await localRes.json();
        const user = gqlData?.data?.matchedUser;
        if (user) {
          const acList = user.submitStats?.acSubmissionNum || [];
          const findCount = (diff: string) =>
            acList.find((x: { difficulty: string; count: number }) => x.difficulty === diff)
              ?.count;
          solvedData = {
            totalSolved: findCount("All"),
            easySolved: findCount("Easy"),
            mediumSolved: findCount("Medium"),
            hardSolved: findCount("Hard"),
            ranking: user.profile?.ranking,
            submissionCalendar: user.userCalendar?.submissionCalendar,
          };
          contestData = {
            contestRating: gqlData?.data?.userContestRanking?.rating,
            contestTopPercentage: gqlData?.data?.userContestRanking?.topPercentage,
          };
        }
      }
    } catch {
      // ignore
    }
  }

  if (solvedData) {
    const calStats = buildHeatmapFromCalendar(solvedData.submissionCalendar);
    return {
      username,
      totalSolved: solvedData.totalSolved ?? FALLBACK_LEETCODE.totalSolved,
      easySolved: solvedData.easySolved ?? FALLBACK_LEETCODE.easySolved,
      mediumSolved: solvedData.mediumSolved ?? FALLBACK_LEETCODE.mediumSolved,
      hardSolved: solvedData.hardSolved ?? FALLBACK_LEETCODE.hardSolved,
      totalQuestions: solvedData.totalQuestions ?? FALLBACK_LEETCODE.totalQuestions,
      ranking: solvedData.ranking ?? FALLBACK_LEETCODE.ranking,
      contestRating: contestData?.contestRating
        ? Math.round(contestData.contestRating)
        : FALLBACK_LEETCODE.contestRating,
      topPercentage: contestData?.contestTopPercentage
        ? Number(contestData.contestTopPercentage.toFixed(1))
        : FALLBACK_LEETCODE.topPercentage,
      totalActiveDays: calStats.totalActiveDays,
      totalSubmissionsLastYear: calStats.totalSubmissionsLastYear,
      currentStreak: calStats.currentStreak,
      heatmap: calStats.heatmap,
      fetchedAt: new Date().toISOString(),
      isLive: true,
    };
  }

  return FALLBACK_LEETCODE;
}
