import { useMemo } from "react";
import {
  STADIUMS,
  countMatchesByStadium,
  getStadiumImage,
  type StadiumFilter as StadiumFilterValue,
} from "../lib/stadiums";

interface StadiumFilterProps {
  value: StadiumFilterValue;
  onChange: (value: StadiumFilterValue) => void;
}

export function StadiumFilter({ value, onChange }: StadiumFilterProps) {
  const matchCounts = useMemo(() => countMatchesByStadium(), []);

  const select = (next: StadiumFilterValue) => {
    if (next !== value) onChange(next);
  };

  return (
    <div className="stadium-filter">
      <button
        type="button"
        className={`stadium-chip all${value === "all" ? " active" : ""}`}
        aria-pressed={value === "all"}
        onClick={() => select("all")}
      >
        <span className="stadium-chip-icon">🏟️</span>
        <span className="stadium-chip-name">All stadiums</span>
        <span className="stadium-chip-count">{STADIUMS.length} venues</span>
      </button>

      {STADIUMS.map((stadium) => (
        <StadiumChip
          key={stadium.id}
          name={stadium.name}
          city={stadium.city}
          region={stadium.region}
          image={getStadiumImage(stadium.id)}
          count={matchCounts[stadium.id]}
          active={value === stadium.id}
          onSelect={() => select(stadium.id)}
        />
      ))}
    </div>
  );
}

function StadiumChip({
  name,
  city,
  region,
  image,
  count,
  active,
  onSelect,
}: {
  name: string;
  city: string;
  region: string;
  image: string;
  count: number;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`stadium-chip${active ? " active" : ""}`}
      aria-pressed={active}
      onClick={onSelect}
    >
      <span className="stadium-chip-img-wrap">
        <img
          className="stadium-chip-img"
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </span>
      <span className="stadium-chip-name">{name}</span>
      <span className="stadium-chip-meta">
        {city}, {region} · {count} matches
      </span>
    </button>
  );
}
