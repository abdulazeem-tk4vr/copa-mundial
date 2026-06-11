import { useState } from "react";
import { TEAMS, type TeamCode } from "../data/schedule";
import { useApp } from "../context/AppProvider";
import { getStadium, getStadiumImage, type StadiumFilter as StadiumFilterValue } from "../lib/stadiums";
import { CollapsibleSection } from "./CollapsibleSection";
import { Flag } from "./Flag";
import { StadiumFilter } from "./StadiumFilter";
import { TeamPicker } from "./TeamPicker";

type FilterTab = "team" | "stadium";

interface FilterPanelProps {
  stadiumFilter: StadiumFilterValue;
  onStadiumChange: (value: StadiumFilterValue) => void;
  onResetAll: () => void;
}

export function FilterPanel({
  stadiumFilter,
  onStadiumChange,
  onResetAll,
}: FilterPanelProps) {
  const [tab, setTab] = useState<FilterTab>("team");
  const { pinned, togglePin, clearPins } = useApp();

  const hasTeamFilter = pinned.size > 0;
  const hasStadiumFilter = stadiumFilter !== "all";
  const hasAnyFilter = hasTeamFilter || hasStadiumFilter;
  const activeFilterCount =
    (hasTeamFilter ? pinned.size : 0) + (hasStadiumFilter ? 1 : 0);

  const selectTab = (next: FilterTab) => {
    if (next !== tab) setTab(next);
  };

  return (
    <CollapsibleSection
      id="filtersSection"
      className="filters-section"
      storageKey="wc26-section-filters"
      title="Filters"
      subtitle="Filter by team, by stadium, or both together — when combined, only matches for your team at that venue are shown."
      badge={
        hasAnyFilter
          ? `${activeFilterCount} active filter${activeFilterCount === 1 ? "" : "s"}`
          : undefined
      }
    >
      {hasAnyFilter ? (
        <div className="filter-summary">
          <div className="filter-summary-label">Active filters</div>
          <div className="filter-summary-chips">
            {hasStadiumFilter ? (
              <button
                type="button"
                className="filter-chip stadium"
                onClick={() => onStadiumChange("all")}
                title="Remove stadium filter"
              >
                <img
                  className="filter-chip-thumb"
                  src={getStadiumImage(stadiumFilter)}
                  alt=""
                />
                <span>{getStadium(stadiumFilter).name}</span>
                <span className="filter-chip-x" aria-hidden="true">
                  ×
                </span>
              </button>
            ) : null}
            {[...(pinned as Set<TeamCode>)].map((code) => (
              <button
                key={code}
                type="button"
                className="filter-chip team"
                onClick={() => togglePin(code)}
                title={`Unpin ${TEAMS[code][0]}`}
              >
                <Flag code={code} size="sm" />
                <span>{TEAMS[code][0]}</span>
                <span className="filter-chip-x" aria-hidden="true">
                  ×
                </span>
              </button>
            ))}
          </div>
          <div className="filter-summary-actions">
            {hasTeamFilter ? (
              <button type="button" className="filter-action" onClick={clearPins}>
                Clear teams
              </button>
            ) : null}
            {hasStadiumFilter ? (
              <button
                type="button"
                className="filter-action"
                onClick={() => onStadiumChange("all")}
              >
                Clear stadium
              </button>
            ) : null}
            <button type="button" className="filter-reset-all" onClick={onResetAll}>
              Reset all
            </button>
          </div>
        </div>
      ) : null}

      <div className="filter-tabs" role="tablist" aria-label="Filter type">
        <button
          type="button"
          role="tab"
          id="filter-tab-team"
          aria-selected={tab === "team"}
          aria-controls="filter-panel-team"
          className={`filter-tab${tab === "team" ? " active" : ""}`}
          onClick={() => selectTab("team")}
        >
          <span className="filter-tab-icon">⚽</span>
          Filter by team
          {hasTeamFilter ? <span className="filter-tab-badge">{pinned.size}</span> : null}
        </button>
        <button
          type="button"
          role="tab"
          id="filter-tab-stadium"
          aria-selected={tab === "stadium"}
          aria-controls="filter-panel-stadium"
          className={`filter-tab${tab === "stadium" ? " active" : ""}`}
          onClick={() => selectTab("stadium")}
        >
          <span className="filter-tab-icon">🏟️</span>
          Filter by stadium
          {hasStadiumFilter ? <span className="filter-tab-badge">1</span> : null}
        </button>
      </div>

      <div className="filter-panel">
        {tab === "team" ? (
          <div
            id="filter-panel-team"
            role="tabpanel"
            aria-labelledby="filter-tab-team"
            className="filter-panel-body filter-panel-scroll"
          >
            <p className="filter-hint">
              Tap teams to pin them — their fixtures jump to the top and get countdown cards above.
            </p>
            <TeamPicker />
          </div>
        ) : (
          <div
            id="filter-panel-stadium"
            role="tabpanel"
            aria-labelledby="filter-tab-stadium"
            className="filter-panel-body filter-panel-scroll"
          >
            <p className="filter-hint">
              Pick a venue to focus the hero, match lists, and knockouts on that stadium only.
            </p>
            <StadiumFilter value={stadiumFilter} onChange={onStadiumChange} />
          </div>
        )}
      </div>
    </CollapsibleSection>
  );
}
