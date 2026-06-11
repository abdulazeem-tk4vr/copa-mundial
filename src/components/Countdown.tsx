import { getCountdownParts, pad2 } from "../lib/countdown";

interface CountdownProps {
  kickoff: number;
  now: number;
  variant?: "hero" | "mini";
}

const HERO_LABELS = ["days", "hours", "mins", "secs"] as const;
const MINI_LABELS = ["days", "hrs", "min", "sec"] as const;

export function Countdown({ kickoff, now, variant = "hero" }: CountdownProps) {
  const parts = getCountdownParts(kickoff, now);
  if (!parts) return null;

  const units = ["d", "h", "m", "s"] as const;
  const labels = variant === "hero" ? HERO_LABELS : MINI_LABELS;

  if (variant === "mini") {
    return (
      <div className="mini-cd">
        {units.map((u, i) => (
          <div key={u}>
            <div className="n">{pad2(parts[u])}</div>
            <div className="l">{labels[i]}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="countdown" aria-live="polite">
      {units.map((u, i) => (
        <div key={u} className="cd-box">
          <div className="num">{pad2(parts[u])}</div>
          <div className="lbl">{labels[i]}</div>
        </div>
      ))}
    </div>
  );
}
