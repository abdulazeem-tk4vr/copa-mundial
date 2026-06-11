import { useRef } from "react";
import { formatTimezoneLabel } from "../lib/format";
import { useApp } from "../context/AppProvider";

export function Header() {
  const { sfxOn, musicOn, toggleSfx, toggleMusic, loadCustomTrack, playUiClick } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <header>
      <div className="logo">
        Fifa&nbsp;26
        <small>WORLD CUP MATCH TRACKER</small>
      </div>
      <div className="spacer" />
      <div className="chip" id="tzChip">
        <span className="dot" />
        <span id="tzText">📍 {formatTimezoneLabel()}</span>
      </div>
      <div className="sound-controls">
        <button
          type="button"
          className={`icon-btn${musicOn ? "" : " off"}`}
          aria-pressed={musicOn}
          onClick={toggleMusic}
        >
          🎵 Music
        </button>
        <button
          type="button"
          className={`icon-btn${sfxOn ? "" : " off"}`}
          aria-pressed={sfxOn}
          onClick={toggleSfx}
        >
          🔊 SFX
        </button>
        <button
          type="button"
          className="icon-btn"
          title="Play your own song file at low volume"
          onClick={() => {
            playUiClick(560);
            fileRef.current?.click();
          }}
        >
          📀 My track
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="audio/*"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) loadCustomTrack(file);
            e.target.value = "";
          }}
        />
      </div>
    </header>
  );
}
