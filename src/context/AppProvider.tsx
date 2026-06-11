import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import type { TeamCode } from "../data/schedule";
import {
  isGroovePlaying,
  playCheer,
  playClick,
  resumeAudioContext,
  startGroove,
  stopGroove,
} from "../lib/audio";
import { burstConfetti } from "../lib/confetti";
import { appConfig } from "../config";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface AppContextValue {
  pinned: Set<TeamCode>;
  isPinned: (code: TeamCode) => boolean;
  togglePin: (code: TeamCode) => void;
  clearPins: () => void;
  pinMatch: (home: TeamCode, away: TeamCode) => void;
  unpinMatch: (home: TeamCode, away: TeamCode) => void;
  isMatchPinned: (home: TeamCode, away: TeamCode) => boolean;
  sfxOn: boolean;
  musicOn: boolean;
  toggleSfx: () => void;
  toggleMusic: () => void;
  loadCustomTrack: (file: File) => void;
  playUiClick: (freq?: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const PINS_KEY = "wc26-pins";
const SFX_KEY = "wc26-sfx";
const MUSIC_KEY = "wc26-music";
export function AppProvider({ children }: { children: ReactNode }) {
  const [pinnedCodes, setPinnedCodes] = useLocalStorage<TeamCode[]>(PINS_KEY, []);
  const [sfxOn, setSfxOn] = useLocalStorage(SFX_KEY, true);
  const [musicOn, setMusicOn] = useLocalStorage<boolean>(
    MUSIC_KEY,
    appConfig.musicEnabledByDefault
  );
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const userAudioRef = useRef<HTMLAudioElement | null>(null);
  const userAudioUrlRef = useRef<string | null>(null);

  const pinned = useMemo(() => new Set(pinnedCodes), [pinnedCodes]);

  const stopAllMusic = useCallback(() => {
    stopGroove();
    userAudioRef.current?.pause();
    if (userAudioRef.current) {
      userAudioRef.current = null;
    }
    if (userAudioUrlRef.current) {
      URL.revokeObjectURL(userAudioUrlRef.current);
      userAudioUrlRef.current = null;
    }
    bgMusicRef.current?.pause();
  }, []);

  const tryStartMusic = useCallback(async (): Promise<boolean> => {
    if (!musicOn) return false;
    if (userAudioRef.current) {
      userAudioRef.current.volume = 0.12;
      try {
        await userAudioRef.current.play();
        return true;
      } catch {
        return false;
      }
    }
    if (isGroovePlaying()) return true;
    const bg = bgMusicRef.current;
    if (appConfig.daiDaiEnabled && bg) {
      try {
        await bg.play();
        return true;
      } catch {
        /* fall through to synthesized groove */
      }
    }
    try {
      resumeAudioContext();
      startGroove();
      return true;
    } catch {
      return false;
    }
  }, [musicOn]);

  useEffect(() => {
    // dai-dai track — playback gated by appConfig.daiDaiEnabled in tryStartMusic
    const bg = new Audio("/assets/dai-dai.mp3");
    bg.loop = true;
    bg.volume = 0.15;
    bgMusicRef.current = bg;
    return () => {
      bg.pause();
      bgMusicRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (musicOn) {
      void tryStartMusic().then((ok) => {
        if (!ok) {
          const kick = () => {
            void tryStartMusic().then((started) => {
              if (started) {
                ["pointerdown", "keydown", "touchstart"].forEach((ev) =>
                  removeEventListener(ev, kick)
                );
              }
            });
          };
          ["pointerdown", "keydown", "touchstart"].forEach((ev) =>
            addEventListener(ev, kick)
          );
        }
      });
    } else {
      stopAllMusic();
    }
  }, [musicOn, tryStartMusic, stopAllMusic]);

  const playUiClick = useCallback(
    (freq?: number) => playClick(sfxOn, freq),
    [sfxOn]
  );

  const togglePin = useCallback(
    (code: TeamCode) => {
      setPinnedCodes((prev) => {
        const set = new Set(prev);
        if (set.has(code)) {
          set.delete(code);
          playClick(sfxOn, 420);
          return [...set];
        }
        set.add(code);
        playCheer(sfxOn);
        burstConfetti(26);
        return [...set];
      });
    },
    [setPinnedCodes, sfxOn]
  );

  const clearPins = useCallback(() => {
    setPinnedCodes((prev) => {
      if (!prev.length) return prev;
      playClick(sfxOn, 420);
      return [];
    });
  }, [setPinnedCodes, sfxOn]);

  const pinMatch = useCallback(
    (home: TeamCode, away: TeamCode) => {
      setPinnedCodes((prev) => {
        const set = new Set(prev);
        set.add(home);
        set.add(away);
        playCheer(sfxOn);
        burstConfetti(28);
        return [...set];
      });
    },
    [setPinnedCodes, sfxOn]
  );

  const unpinMatch = useCallback(
    (home: TeamCode, away: TeamCode) => {
      setPinnedCodes((prev) => {
        const set = new Set(prev);
        set.delete(home);
        set.delete(away);
        playClick(sfxOn, 420);
        return [...set];
      });
    },
    [setPinnedCodes, sfxOn]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      pinned,
      isPinned: (code) => pinned.has(code),
      togglePin,
      clearPins,
      pinMatch,
      unpinMatch,
      isMatchPinned: (home, away) => pinned.has(home) || pinned.has(away),
      sfxOn,
      musicOn,
      toggleSfx: () => {
        setSfxOn((on) => {
          const next = !on;
          if (next) playClick(true);
          return next;
        });
      },
      toggleMusic: () => {
        setMusicOn((on) => {
          const next = !on;
          playClick(sfxOn, 520);
          if (!next) stopAllMusic();
          else void tryStartMusic();
          return next;
        });
      },
      loadCustomTrack: (file) => {
        stopAllMusic();
        const url = URL.createObjectURL(file);
        userAudioUrlRef.current = url;
        const audio = new Audio(url);
        audio.loop = true;
        audio.volume = 0.12;
        userAudioRef.current = audio;
        setMusicOn(true);
        void audio.play();
        burstConfetti(40);
        playCheer(sfxOn);
      },
      playUiClick,
    }),
    [
      pinned,
      togglePin,
      clearPins,
      pinMatch,
      unpinMatch,
      sfxOn,
      musicOn,
      setSfxOn,
      setMusicOn,
      stopAllMusic,
      tryStartMusic,
      playUiClick,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
