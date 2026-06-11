import { TEAMS } from "../data/schedule";
import { dayFormatter, timeFormatter } from "../lib/format";
import type { PinnedNextCard } from "../types";
import { Countdown } from "./Countdown";
import { Flag } from "./Flag";

interface NextCardProps {
  card: PinnedNextCard;
  now: number;
}

export function NextCard({ card, now }: NextCardProps) {
  const { m, codes } = card;
  return (
    <div className="next-card">
      <div className="who">
        {codes.map((code, i) => (
          <span key={code} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            {i > 0 ? " · " : null}
            <Flag code={code} size="sm" /> {TEAMS[code][0]}
          </span>
        ))}
      </div>
      <div className="fixture">
        <Flag code={m.h} size="sm" /> {TEAMS[m.h][0]}{" "}
        <span className="vs-sm">VS</span>{" "}
        <Flag code={m.a} size="sm" /> {TEAMS[m.a][0]}
      </div>
      <div className="where">
        {dayFormatter.format(new Date(m.t))} · {timeFormatter.format(new Date(m.t))} your time · {m.v}
      </div>
      <Countdown kickoff={m.t} now={now} variant="mini" />
    </div>
  );
}
