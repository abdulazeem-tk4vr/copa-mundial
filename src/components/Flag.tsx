import { TEAMS } from "../data/schedule";
import type { FlagSize, TeamCode } from "../types";

interface FlagProps {
  code: TeamCode;
  size: FlagSize;
}

export function Flag({ code, size }: FlagProps) {
  const team = TEAMS[code];
  if (!team) return <span aria-hidden>❔</span>;
  const [, , , iso] = team;
  return (
    <span
      className={`fi fi-${iso} flag-${size}`}
      role="img"
      aria-label={`${team[0]} flag`}
      title={team[0]}
    />
  );
}
