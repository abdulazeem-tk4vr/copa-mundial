import type { TeamCode } from "../data/schedule";

export type { TeamCode };
export type FlagSize = "big" | "tile" | "mid" | "sm";

export interface ParsedMatch {
  h: TeamCode;
  a: TeamCode;
  t: number;
  v: string;
  i: number;
}

export interface ParsedKnockout {
  stage: string;
  t: number;
  v: string;
}

export interface CountdownParts {
  d: number;
  h: number;
  m: number;
  s: number;
}

export interface PinnedNextCard {
  m: ParsedMatch;
  codes: TeamCode[];
}
