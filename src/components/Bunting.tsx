import { useMemo } from "react";
import { CONFETTI_COLORS } from "../data/schedule";

export function Bunting() {
  const flags = useMemo(() => {
    const n = Math.ceil(window.innerWidth / 30);
    return Array.from({ length: n }, (_, i) => CONFETTI_COLORS[i % CONFETTI_COLORS.length]);
  }, []);

  return (
    <div className="bunting" aria-hidden="true">
      {flags.map((color, i) => (
        <span key={i} style={{ ["--c" as string]: color }} />
      ))}
    </div>
  );
}
