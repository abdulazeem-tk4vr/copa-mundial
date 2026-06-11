import { memo } from "react";
import { TEAMS, STRIPES } from "../data/schedule";
import { useApp } from "../context/AppProvider";
import { timeFormatter, venueCity, venueStadium } from "../lib/format";
import { isLive, isSoon } from "../lib/schedule";
import type { ParsedMatch } from "../types";
import { Flag } from "./Flag";

interface MatchCardProps {
  match: ParsedMatch;
  now: number;
}

export const MatchCard = memo(function MatchCard({ match, now }: MatchCardProps) {
  const { isMatchPinned, pinMatch, unpinMatch } = useApp();
  const starred = isMatchPinned(match.h, match.a);
  const live = isLive(match.t, now);
  const soon = isSoon(match.t, now);
  const [, , group] = TEAMS[match.h];

  const toggleStar = () => {
    if (starred) unpinMatch(match.h, match.a);
    else pinMatch(match.h, match.a);
  };

  return (
    <div
      className={`match-card${starred ? " starred" : ""}`}
      style={{ ["--stripe" as string]: STRIPES[match.i % STRIPES.length] }}
    >
      <div className="mc-top">
        <span>Group {group}</span>
        {live ? (
          <span className="soon-tag">LIVE</span>
        ) : soon ? (
          <span className="soon-tag">SOON</span>
        ) : (
          <span>{venueCity(match.v)}</span>
        )}
      </div>
      <div className="mc-teams">
        <div className="mc-team">
          <span className="flag">
            <Flag code={match.h} size="mid" />
          </span>
          <span className="nm">{TEAMS[match.h][0]}</span>
        </div>
        <span className="mc-vs">VS</span>
        <div className="mc-team">
          <span className="flag">
            <Flag code={match.a} size="mid" />
          </span>
          <span className="nm">{TEAMS[match.a][0]}</span>
        </div>
      </div>
      <div className="mc-meta">
        <span className="mc-time">{timeFormatter.format(new Date(match.t))}</span>
        <span style={{ flex: 1, textAlign: "center" }}>{venueStadium(match.v)}</span>
        <button
          type="button"
          className="pin-btn"
          aria-label="Pin teams in this match"
          title="Pin both teams"
          onClick={toggleStar}
        >
          {starred ? "⭐" : "☆"}
        </button>
      </div>
    </div>
  );
});
