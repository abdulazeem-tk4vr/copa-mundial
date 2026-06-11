import type { ReactNode } from "react";
import { TEAMS } from "../data/schedule";
import { dayFormatter, timeFormatter } from "../lib/format";
import type { ParsedMatch } from "../types";
import { Countdown } from "./Countdown";
import { Flag } from "./Flag";

interface HeroSectionProps {
  liveMatch?: ParsedMatch;
  nextMatch?: ParsedMatch;
  now: number;
}

function Matchup({ home, away }: { home: ParsedMatch["h"]; away: ParsedMatch["a"] }) {
  return (
    <div className="matchup">
      <div className="team-big">
        <span className="flag">
          <Flag code={home} size="big" />
        </span>
        <span className="name">{TEAMS[home][0]}</span>
      </div>
      <span className="vs">VS</span>
      <div className="team-big">
        <span className="flag">
          <Flag code={away} size="big" />
        </span>
        <span className="name">{TEAMS[away][0]}</span>
      </div>
    </div>
  );
}

export function HeroSection({ liveMatch, nextMatch, now }: HeroSectionProps) {
  let eyebrow = "Next kickoff";
  let meta: ReactNode = null;
  let matchup: ReactNode = null;
  let footer: ReactNode = null;

  if (liveMatch) {
    eyebrow = "Live right now";
    matchup = <Matchup home={liveMatch.h} away={liveMatch.a} />;
    meta = (
      <>
        <b>{liveMatch.v}</b> · kicked off {timeFormatter.format(new Date(liveMatch.t))} your time
      </>
    );
    footer = <div className="kicked">⚽ Match in play!</div>;
  } else if (nextMatch) {
    matchup = <Matchup home={nextMatch.h} away={nextMatch.a} />;
    meta = (
      <>
        <b>{nextMatch.v}</b> · {dayFormatter.format(new Date(nextMatch.t))} ·{" "}
        <b>{timeFormatter.format(new Date(nextMatch.t))}</b> your time
      </>
    );
    footer = <Countdown kickoff={nextMatch.t} now={now} />;
  } else {
    eyebrow = "Group stage complete";
    meta = "Knockout pairings drop as the bracket is set — check the slots below.";
  }

  return (
    <div className="hero">
      <div className="hero-card">
        <div className="sunburst" aria-hidden="true" />
        <div className="eyebrow">{eyebrow}</div>
        {matchup}
        <div className="meta">{meta}</div>
        {footer}
      </div>
    </div>
  );
}
