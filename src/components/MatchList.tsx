import type { ReactNode } from "react";
import { dayFormatter } from "../lib/format";
import type { ParsedKnockout, ParsedMatch } from "../types";
import { KnockoutCard } from "./KnockoutCard";
import { MatchCard } from "./MatchCard";

interface MatchListProps {
  matches: ParsedMatch[];
  now: number;
  emptyMessage: string;
  knockouts?: ParsedKnockout[];
  knockoutLimit?: number;
}

export function MatchList({
  matches,
  now,
  emptyMessage,
  knockouts,
  knockoutLimit = 12,
}: MatchListProps) {
  if (!matches.length && !knockouts?.length) {
    return <div className="empty">{emptyMessage}</div>;
  }

  const blocks: ReactNode[] = [];
  let lastDay = "";
  let grid: ParsedMatch[] = [];

  const flushGrid = () => {
    if (!grid.length) return;
    blocks.push(
      <div key={`grid-${lastDay}-${grid[0]?.i}`} className="match-list">
        {grid.map((m) => (
          <MatchCard key={m.i} match={m} now={now} />
        ))}
      </div>
    );
    grid = [];
  };

  for (const m of matches) {
    const day = dayFormatter.format(new Date(m.t));
    if (day !== lastDay) {
      flushGrid();
      lastDay = day;
      blocks.push(
        <div key={`day-${day}`} className="day-head">
          {day}
        </div>
      );
    }
    grid.push(m);
  }
  flushGrid();

  if (knockouts?.length) {
    blocks.push(
      <div key="ko-head" className="day-head">
        Knockout rounds · teams TBD
      </div>
    );
    blocks.push(
      <div key="ko-grid" className="match-list">
        {knockouts.slice(0, knockoutLimit).map((k, i) => (
          <KnockoutCard key={`${k.stage}-${k.t}`} knockout={k} index={i} />
        ))}
      </div>
    );
  }

  return <>{blocks}</>;
}
