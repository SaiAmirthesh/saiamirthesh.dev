import { getAssetPath } from "@/lib/utils";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubContributionsData {
  total: number;
  contributions: ContributionDay[];
  fetchedAt: string;
  isLive: boolean;
}

export interface GithubStats {
  totalContributions: number;
  publicRepos: number;
  followers: number;
  following: number;
}

export async function fetchGithubContributions(
  username: string = "SaiAmirthesh"
): Promise<GithubContributionsData> {
  const bust = Date.now();
  // Query live CORS-enabled contribution API directly first so static GitHub Pages builds
  // always receive real-time daily data on every request; fallback to /api/github.
  const endpoints = [
    `https://github-contributions-api.jogruber.de/v4/${username}?y=last&_t=${bust}`,
    getAssetPath("/api/github"),
  ];

  for (const url of endpoints) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.contributions)) {
          const total =
            data.total?.lastYear ??
            data.contributions.reduce(
              (acc: number, c: { count?: number }) => acc + (c.count || 0),
              0
            );
          return {
            total,
            contributions: data.contributions,
            fetchedAt: new Date().toISOString(),
            isLive: true,
          };
        }
      }
    } catch {
      // try next endpoint
    }
  }

  return {
    total: 0,
    contributions: [],
    fetchedAt: new Date().toISOString(),
    isLive: false,
  };
}

export async function fetchGithubStats(
  username: string = "SaiAmirthesh"
): Promise<GithubStats> {
  try {
    const userRes = await fetch(`https://api.github.com/users/${username}`, {
      cache: "no-store",
    });
    if (userRes.ok) {
      const userData = await userRes.json();
      return {
        totalContributions: 0,
        publicRepos: userData?.public_repos ?? 27,
        followers: userData?.followers ?? 15,
        following: userData?.following ?? 10,
      };
    }
  } catch {
    // fallback below
  }

  return {
    totalContributions: 0,
    publicRepos: 27,
    followers: 15,
    following: 10,
  };
}
