import { useMemo } from "react";
import { getUpcomingKnockouts, getUpcomingMatches } from "../lib/schedule";
import type { ParsedKnockout, ParsedMatch } from "../types";

export function useSchedule(now: number): {
  upcoming: ParsedMatch[];
  knockouts: ParsedKnockout[];
  nextMatch: ParsedMatch | undefined;
  liveMatch: ParsedMatch | undefined;
} {
  return useMemo(() => {
    const upcoming = getUpcomingMatches(now);
    const knockouts = getUpcomingKnockouts(now);
    const liveMatch = upcoming.find((m) => m.t <= now);
    const nextMatch = upcoming.find((m) => m.t > now);
    return { upcoming, knockouts, nextMatch, liveMatch };
  }, [now]);
}
