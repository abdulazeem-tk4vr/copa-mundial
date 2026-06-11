import { KNOCKOUTS, MATCHES } from "../data/schedule";
import { filterByStadium, resolveStadiumId, type StadiumFilter } from "./stadiums";
import type { ParsedKnockout, ParsedMatch, TeamCode } from "../types";

const LIVE_WINDOW_MS = 2 * 60 * 60 * 1000;

export function getUpcomingMatches(now = Date.now()): ParsedMatch[] {
  return MATCHES.map((m, i) => ({
    h: m[0],
    a: m[1],
    t: new Date(m[2]).getTime(),
    v: m[3],
    i,
  }))
    .filter((m) => m.t > now - LIVE_WINDOW_MS)
    .sort((a, b) => a.t - b.t);
}

export function getUpcomingKnockouts(now = Date.now()): ParsedKnockout[] {
  return KNOCKOUTS.map((k) => ({
    stage: k[0],
    t: new Date(k[1]).getTime(),
    v: k[2],
  })).filter((k) => k.t > now - LIVE_WINDOW_MS);
}

export function isLive(kickoff: number, now = Date.now()): boolean {
  return kickoff <= now && now - kickoff < LIVE_WINDOW_MS;
}

export function isSoon(kickoff: number, now = Date.now()): boolean {
  return kickoff > now && kickoff - now < 6 * 60 * 60 * 1000;
}

export function matchInvolvesTeam(m: ParsedMatch, code: TeamCode): boolean {
  return m.h === code || m.a === code;
}

export function matchInvolvesPinnedTeam(
  m: ParsedMatch,
  pinned: ReadonlySet<TeamCode>
): boolean {
  return pinned.has(m.h) || pinned.has(m.a);
}

/** Stadium-only, team-only, or AND when both are active. */
export function filterMatches(
  matches: readonly ParsedMatch[],
  pinned: ReadonlySet<TeamCode>,
  stadiumFilter: StadiumFilter
): ParsedMatch[] {
  const hasTeamFilter = pinned.size > 0;
  const hasStadiumFilter = stadiumFilter !== "all";

  if (hasTeamFilter && hasStadiumFilter) {
    return matches.filter(
      (m) =>
        matchInvolvesPinnedTeam(m, pinned) && resolveStadiumId(m.v) === stadiumFilter
    );
  }
  if (hasStadiumFilter) return filterByStadium(matches, stadiumFilter);
  return [...matches];
}

export function filterKnockouts(
  knockouts: readonly ParsedKnockout[],
  pinned: ReadonlySet<TeamCode>,
  stadiumFilter: StadiumFilter
): ParsedKnockout[] {
  const hasTeamFilter = pinned.size > 0;
  const hasStadiumFilter = stadiumFilter !== "all";

  // Knockouts have no teams — hide when combined with a team filter (no intersection).
  if (hasTeamFilter && hasStadiumFilter) return [];
  if (hasStadiumFilter) return filterByStadium(knockouts, stadiumFilter);
  return [...knockouts];
}
