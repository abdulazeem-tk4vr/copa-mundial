/** App defaults — change here without touching feature code. */
export const appConfig = {
  /** Background music on first load (only when a track is available). */
  musicEnabledByDefault: false,
  /** Built-in background score file removed — use 📀 My track for audio. */
  backgroundScoreEnabled: false,
  backgroundScoreVolume: 0.05,
  /** Synthesized Web Audio groove fallback. */
  grooveEnabled: false,
} as const;
