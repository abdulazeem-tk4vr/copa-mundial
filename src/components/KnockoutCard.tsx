import { STRIPES } from "../data/schedule";
import { dayFormatter, timeFormatter, venueCity, venueStadium } from "../lib/format";
import type { ParsedKnockout } from "../types";

interface KnockoutCardProps {
  knockout: ParsedKnockout;
  index: number;
}

export function KnockoutCard({ knockout, index }: KnockoutCardProps) {
  return (
    <div
      className="match-card"
      style={{ ["--stripe" as string]: STRIPES[index % STRIPES.length] }}
    >
      <div className="mc-top">
        <span>{knockout.stage}</span>
        <span>{venueCity(knockout.v)}</span>
      </div>
      <div className="mc-teams">
        <div className="mc-team">
          <span className="flag">❔</span>
          <span className="nm">TBD</span>
        </div>
        <span className="mc-vs">VS</span>
        <div className="mc-team">
          <span className="flag">❔</span>
          <span className="nm">TBD</span>
        </div>
      </div>
      <div className="mc-meta">
        <span className="mc-time">{timeFormatter.format(new Date(knockout.t))}</span>
        <span style={{ flex: 1, textAlign: "center" }}>
          {dayFormatter.format(new Date(knockout.t))} · {venueStadium(knockout.v)}
        </span>
        <span />
      </div>
    </div>
  );
}
