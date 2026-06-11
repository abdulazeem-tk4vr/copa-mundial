type GrooveNodes = { id: ReturnType<typeof setInterval>; master: GainNode };

let actx: AudioContext | null = null;
let musicNodes: GrooveNodes | null = null;

function ctx(): AudioContext {
  if (!actx) actx = new AudioContext();
  if (actx.state === "suspended") void actx.resume();
  return actx;
}

export function playClick(sfxOn: boolean, freq = 620): void {
  if (!sfxOn) return;
  try {
    const c = ctx();
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(freq, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(freq * 1.6, c.currentTime + 0.06);
    g.gain.setValueAtTime(0.18, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.16);
    o.connect(g).connect(c.destination);
    o.start();
    o.stop(c.currentTime + 0.18);
  } catch {
    /* audio unavailable */
  }
}

export function playCheer(sfxOn: boolean): void {
  if (!sfxOn) return;
  try {
    const c = ctx();
    [523, 659, 784].forEach((f, i) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "square";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, c.currentTime + i * 0.07);
      g.gain.exponentialRampToValueAtTime(0.12, c.currentTime + i * 0.07 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + i * 0.07 + 0.3);
      o.connect(g).connect(c.destination);
      o.start(c.currentTime + i * 0.07);
      o.stop(c.currentTime + i * 0.07 + 0.32);
    });
  } catch {
    /* audio unavailable */
  }
}

export function startGroove(): void {
  const c = ctx();
  const master = c.createGain();
  master.gain.value = 0.1;
  master.connect(c.destination);
  const scale = [0, 3, 5, 7, 10, 12, 15];
  const base = 220;
  let step = 0;
  const id = setInterval(() => {
    const t = c.currentTime;
    if (step % 2 === 0) {
      const n = scale[Math.floor(Math.random() * scale.length)]!;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "sine";
      o.frequency.value = base * 2 ** (n / 12);
      g.gain.setValueAtTime(0.5, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + 0.55);
    }
    const buf = c.createBuffer(1, c.sampleRate * 0.05, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp((-i / d.length) * 6);
    const s = c.createBufferSource();
    s.buffer = buf;
    const sg = c.createGain();
    sg.gain.value = step % 4 === 2 ? 0.25 : 0.1;
    const hp = c.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 5000;
    s.connect(hp).connect(sg).connect(master);
    s.start(t);
    if (step % 4 === 0) {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(140, t);
      o.frequency.exponentialRampToValueAtTime(50, t + 0.18);
      g.gain.setValueAtTime(0.6, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + 0.25);
    }
    step++;
  }, 280);
  musicNodes = { id, master };
}

export function stopGroove(): void {
  if (!musicNodes) return;
  clearInterval(musicNodes.id);
  try {
    musicNodes.master.disconnect();
  } catch {
    /* already disconnected */
  }
  musicNodes = null;
}

export function isGroovePlaying(): boolean {
  return musicNodes !== null;
}

export function resumeAudioContext(): void {
  void ctx();
}
