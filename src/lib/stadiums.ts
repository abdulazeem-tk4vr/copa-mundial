import { KNOCKOUTS, MATCHES } from "../data/schedule";
import {
  STADIUMS,
  STADIUM_BY_ID,
  stadiumImageUrl,
  type StadiumId,
  type StadiumInfo,
} from "../data/stadiums";

export type StadiumFilter = StadiumId | "all";

export function resolveStadiumId(venue: string): StadiumId | null {
  const stadium = venue.split(",")[0]?.trim() ?? venue;
  for (const s of STADIUMS) {
    if (s.matchKeys.some((key) => stadium.startsWith(key) || stadium === key)) {
      return s.id;
    }
  }
  return null;
}

export function getStadium(id: StadiumId): StadiumInfo {
  return STADIUM_BY_ID[id];
}

export function getStadiumImage(id: StadiumId): string {
  return stadiumImageUrl(getStadium(id));
}

export function countMatchesByStadium(): Record<StadiumId, number> {
  const counts = Object.fromEntries(STADIUMS.map((s) => [s.id, 0])) as Record<StadiumId, number>;
  for (const m of MATCHES) {
    const id = resolveStadiumId(m[3]);
    if (id) counts[id]++;
  }
  for (const k of KNOCKOUTS) {
    const id = resolveStadiumId(k[2]);
    if (id) counts[id]++;
  }
  return counts;
}

export function filterByStadium<T extends { v: string }>(
  items: readonly T[],
  filter: StadiumFilter
): T[] {
  if (filter === "all") return [...items];
  return items.filter((item) => resolveStadiumId(item.v) === filter);
}

export function stadiumNamesFromVenues(items: readonly { v: string }[]): string[] {
  const names: string[] = [];
  const seen = new Set<StadiumId>();
  for (const item of items) {
    const id = resolveStadiumId(item.v);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    names.push(getStadium(id).name);
  }
  return names;
}

/** e.g. "at all stadiums" · "at Dallas Stadium" · "at Dallas Stadium & Atlanta Stadium" */
export function formatStadiumScope(
  filter: StadiumFilter,
  items: readonly { v: string }[] = []
): string {
  if (filter !== "all") {
    return `at ${getStadium(filter).name}`;
  }

  const names = stadiumNamesFromVenues(items);
  if (!names.length || names.length === STADIUMS.length) {
    return "at all stadiums";
  }
  if (names.length === 1) {
    return `at ${names[0]}`;
  }
  if (names.length === 2) {
    return `at ${names[0]} & ${names[1]}`;
  }
  const last = names[names.length - 1]!;
  return `at ${names.slice(0, -1).join(", ")} & ${last}`;
}

export { STADIUMS, stadiumImageUrl };
export type { StadiumId, StadiumInfo };
