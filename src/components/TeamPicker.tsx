import { useMemo } from "react";
import { TEAMS, type TeamCode } from "../data/schedule";
import { useApp } from "../context/AppProvider";
import { Flag } from "./Flag";

export function TeamPicker() {
  const { isPinned, togglePin } = useApp();

  const groups = useMemo(() => {
    const map: Record<string, { code: TeamCode; name: string }[]> = {};
    (Object.entries(TEAMS) as [TeamCode, (typeof TEAMS)[TeamCode]][]).forEach(([code, [name, , g]]) => {
      (map[g] ??= []).push({ code, name });
    });
    return Object.keys(map)
      .sort()
      .map((g) => ({ group: g, teams: map[g]! }));
  }, []);

  return (
    <div id="teamPicker">
      {groups.map(({ group, teams }) => (
        <div key={group} className="group-block">
          <div className="group-label">Group {group}</div>
          <div className="team-grid">
            {teams.map((t) => {
              const pinned = isPinned(t.code);
              return (
                <button
                  key={t.code}
                  type="button"
                  className={`team-chip${pinned ? " pinned" : ""}`}
                  aria-pressed={pinned}
                  onClick={() => togglePin(t.code)}
                >
                  <Flag code={t.code} size="tile" />
                  <span className="tname">{t.name}</span>
                  <span className="star">⭐ pinned</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
