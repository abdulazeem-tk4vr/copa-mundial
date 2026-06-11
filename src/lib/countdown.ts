import type { CountdownParts } from "../types";

export function getCountdownParts(targetMs: number, now = Date.now()): CountdownParts | null {
  const diff = targetMs - now;
  if (diff <= 0) return null;
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
