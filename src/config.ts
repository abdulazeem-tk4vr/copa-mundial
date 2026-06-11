/** App defaults — change here without touching feature code. */
export const appConfig = {
  /** Background music off on first load; user can enable via 🎵 Music. */
  musicEnabledByDefault: false,
  /**
   * When false, dai-dai.mp3 is never played (load/play code stays in AppProvider).
   * 🎵 Music uses the synthesized groove instead; 📀 My track still works.
   */
  daiDaiEnabled: false,
} as const;
