/* COPA 26 — World Cup Match Tracker */

function flagHTML(code, size) {
  const t = TEAMS[code];
  if (!t) return "❔";
  return `<span class="fi fi-${t[3]} flag-${size}" role="img" aria-label="${t[0]} flag" title="${t[0]}"></span>`;
}

let pinned = new Set();

function loadPins() {
  try {
    const raw = localStorage.getItem("wc26-pins");
    if (raw) pinned = new Set(JSON.parse(raw));
  } catch (_) {}
}

function savePins() {
  try {
    localStorage.setItem("wc26-pins", JSON.stringify([...pinned]));
  } catch (_) {}
}

let actx = null;
let sfxOn = localStorage.getItem("wc26-sfx") !== "off";
let musicOn = localStorage.getItem("wc26-music") !== "off";
let musicNodes = null;
let userAudio = null;
const bgMusic = document.getElementById("bgMusic");
bgMusic.volume = 0.15;

function ctx() {
  if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
  if (actx.state === "suspended") actx.resume();
  return actx;
}

function clickSound(freq = 620) {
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
  } catch (_) {}
}

function cheerSound() {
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
  } catch (_) {}
}

function startGroove() {
  const c = ctx();
  const master = c.createGain();
  master.gain.value = 0.1;
  master.connect(c.destination);
  const scale = [0, 3, 5, 7, 10, 12, 15];
  const base = 220;
  let step = 0;
  const id = setInterval(() => {
    if (!musicOn) {
      clearInterval(id);
      return;
    }
    const t = c.currentTime;
    if (step % 2 === 0) {
      const n = scale[Math.floor(Math.random() * scale.length)];
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "sine";
      o.frequency.value = base * Math.pow(2, n / 12);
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

function stopGroove() {
  if (musicNodes) {
    clearInterval(musicNodes.id);
    try {
      musicNodes.master.disconnect();
    } catch (_) {}
    musicNodes = null;
  }
}

function stopAllMusic() {
  stopGroove();
  if (userAudio) {
    userAudio.pause();
    userAudio = null;
  }
  bgMusic.pause();
}

function tryStartMusic() {
  if (!musicOn) return Promise.resolve(false);
  if (userAudio) {
    userAudio.volume = 0.12;
    return userAudio.play().then(() => true).catch(() => false);
  }
  if (musicNodes) return Promise.resolve(true);
  return bgMusic.play()
    .then(() => true)
    .catch(() => {
      try {
        const c = ctx();
        if (c.state === "running") {
          startGroove();
          return true;
        }
      } catch (_) {}
      return false;
    });
}

function confetti(n = 36) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "confetti";
    p.style.left = Math.random() * 100 + "vw";
    p.style.width = p.style.height = 6 + Math.random() * 7 + "px";
    p.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    p.style.animationDuration = 1.6 + Math.random() * 1.6 + "s";
    p.style.animationDelay = Math.random() * 0.3 + "s";
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 3600);
  }
}

const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
const dayFmt = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric", timeZone: tz });
const timeFmt = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", timeZone: tz });

document.getElementById("tzText").textContent = "📍 " + tz.replace(/_/g, " ");
document.getElementById("allSub").textContent = "Times shown in your local timezone: " + tz.replace(/_/g, " ") + ".";

(function initBunting() {
  const b = document.getElementById("bunting");
  const n = Math.ceil(innerWidth / 30);
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.style.setProperty("--c", CONFETTI_COLORS[i % CONFETTI_COLORS.length]);
    b.appendChild(s);
  }
})();

function upcoming() {
  const now = Date.now();
  return MATCHES.map((m, i) => ({ h: m[0], a: m[1], t: new Date(m[2]).getTime(), v: m[3], i }))
    .filter((m) => m.t > now - 2 * 60 * 60 * 1000)
    .sort((a, b) => a.t - b.t);
}

function upcomingKO() {
  const now = Date.now();
  return KNOCKOUTS.map((k) => ({ stage: k[0], t: new Date(k[1]).getTime(), v: k[2] }))
    .filter((k) => k.t > now - 2 * 60 * 60 * 1000);
}

function matchCard(m) {
  const [hn, , hg] = TEAMS[m.h];
  const [an] = TEAMS[m.a];
  const starred = pinned.has(m.h) || pinned.has(m.a);
  const live = m.t <= Date.now();
  const soon = !live && m.t - Date.now() < 6 * 60 * 60 * 1000;
  const el = document.createElement("div");
  el.className = "match-card" + (starred ? " starred" : "");
  el.style.setProperty("--stripe", STRIPES[m.i % STRIPES.length]);
  el.innerHTML = `
    <div class="mc-top"><span>Group ${hg}</span>${live ? '<span class="soon-tag">LIVE</span>' : soon ? '<span class="soon-tag">SOON</span>' : `<span>${m.v.split(",")[1] || ""}</span>`}</div>
    <div class="mc-teams">
      <div class="mc-team"><span class="flag">${flagHTML(m.h, "mid")}</span><span class="nm">${hn}</span></div>
      <span class="mc-vs">VS</span>
      <div class="mc-team"><span class="flag">${flagHTML(m.a, "mid")}</span><span class="nm">${an}</span></div>
    </div>
    <div class="mc-meta">
      <span class="mc-time">${timeFmt.format(new Date(m.t))}</span>
      <span style="flex:1;text-align:center">${m.v.split(",")[0]}</span>
      <button class="pin-btn" aria-label="Pin teams in this match" title="Pin both teams">${starred ? "⭐" : "☆"}</button>
    </div>`;
  el.querySelector(".pin-btn").addEventListener("click", () => {
    const wasStarred = pinned.has(m.h) || pinned.has(m.a);
    if (wasStarred) {
      pinned.delete(m.h);
      pinned.delete(m.a);
      clickSound(420);
    } else {
      pinned.add(m.h);
      pinned.add(m.a);
      cheerSound();
      confetti(28);
    }
    savePins();
    renderAll();
  });
  return el;
}

let heroKey = "";

function heroTeams(hc, hn, ac, an) {
  return `<div class="team-big"><span class="flag">${flagHTML(hc, "big")}</span><span class="name">${hn}</span></div>
  <span class="vs">VS</span>
  <div class="team-big"><span class="flag">${flagHTML(ac, "big")}</span><span class="name">${an}</span></div>`;
}

function renderHero() {
  const ups = upcoming();
  const box = document.getElementById("countdown");
  const mu = document.getElementById("heroMatchup");
  const meta = document.getElementById("heroMeta");
  const eb = document.getElementById("heroEyebrow");
  const next = ups.find((m) => m.t > Date.now());
  const live = ups.find((m) => m.t <= Date.now());

  if (live) {
    const key = "live-" + live.i;
    if (heroKey === key) return;
    heroKey = key;
    const [hn] = TEAMS[live.h];
    const [an] = TEAMS[live.a];
    eb.textContent = "Live right now";
    mu.innerHTML = heroTeams(live.h, hn, live.a, an);
    meta.innerHTML = `<b>${live.v}</b> · kicked off ${timeFmt.format(new Date(live.t))} your time`;
    box.innerHTML = `<div class="kicked">⚽ Match in play!</div>`;
    return;
  }

  if (!next) {
    if (heroKey === "done") return;
    heroKey = "done";
    eb.textContent = "Group stage complete";
    mu.innerHTML = "";
    meta.textContent = "Knockout pairings drop as the bracket is set — check the slots below.";
    box.innerHTML = "";
    return;
  }

  const key = "next-" + next.i;
  if (heroKey === key) return;
  heroKey = key;
  const [hn] = TEAMS[next.h];
  const [an] = TEAMS[next.a];
  eb.textContent = "Next kickoff";
  mu.innerHTML = heroTeams(next.h, hn, next.a, an);
  meta.innerHTML = `<b>${next.v}</b> · ${dayFmt.format(new Date(next.t))} · <b>${timeFmt.format(new Date(next.t))}</b> your time`;
  box.innerHTML = `<div class="cd-box"><div class="num" data-u="d">00</div><div class="lbl">days</div></div>
    <div class="cd-box"><div class="num" data-u="h">00</div><div class="lbl">hours</div></div>
    <div class="cd-box"><div class="num" data-u="m">00</div><div class="lbl">mins</div></div>
    <div class="cd-box"><div class="num" data-u="s">00</div><div class="lbl">secs</div></div>`;
  box.dataset.kick = next.t;
  tick();
}

function renderYourNext() {
  const wrap = document.getElementById("yourNext");
  wrap.innerHTML = "";
  if (!pinned.size) {
    wrap.innerHTML = `<div class="empty" style="grid-column:1/-1">Pin a team below and its next fixture appears here with a countdown. ⏱️</div>`;
    return;
  }
  const ups = upcoming();
  const byMatch = new Map();
  [...pinned].forEach((code) => {
    const nm = ups.find((m) => m.t > Date.now() && (m.h === code || m.a === code));
    if (!nm) return;
    if (!byMatch.has(nm.i)) byMatch.set(nm.i, { m: nm, codes: [] });
    byMatch.get(nm.i).codes.push(code);
  });
  if (!byMatch.size) {
    wrap.innerHTML = `<div class="empty" style="grid-column:1/-1">No upcoming group fixtures left for your pinned teams — eyes on the knockout slots below! 🏆</div>`;
    return;
  }
  [...byMatch.values()].sort((a, b) => a.m.t - b.m.t).forEach(({ m, codes }) => {
    const [hn] = TEAMS[m.h];
    const [an] = TEAMS[m.a];
    const who = codes.map((c) => `${flagHTML(c, "sm")} ${TEAMS[c][0]}`).join(" · ");
    const card = document.createElement("div");
    card.className = "next-card";
    card.dataset.kick = m.t;
    card.innerHTML = `
      <div class="who">${who}</div>
      <div class="fixture">${flagHTML(m.h, "sm")} ${hn} <span class="vs-sm">VS</span> ${flagHTML(m.a, "sm")} ${an}</div>
      <div class="where">${dayFmt.format(new Date(m.t))} · ${timeFmt.format(new Date(m.t))} your time · ${m.v}</div>
      <div class="mini-cd">
        <div><div class="n" data-u="d">00</div><div class="l">days</div></div>
        <div><div class="n" data-u="h">00</div><div class="l">hrs</div></div>
        <div><div class="n" data-u="m">00</div><div class="l">min</div></div>
        <div><div class="n" data-u="s">00</div><div class="l">sec</div></div>
      </div>`;
    wrap.appendChild(card);
  });
  tick();
}

function tick() {
  let expired = false;
  document.querySelectorAll("[data-kick]").forEach((el) => {
    const diff = el.dataset.kick - Date.now();
    if (diff <= 0) {
      expired = true;
      return;
    }
    const v = {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
    el.querySelectorAll("[data-u]").forEach((n) => {
      n.textContent = String(v[n.dataset.u]).padStart(2, "0");
    });
  });
  if (expired) {
    heroKey = "";
    renderAll();
  }
}

function renderPicker() {
  const el = document.getElementById("teamPicker");
  el.innerHTML = "";
  const groups = {};
  Object.entries(TEAMS).forEach(([code, [name, , g]]) => {
    (groups[g] = groups[g] || []).push({ code, name });
  });
  Object.keys(groups).sort().forEach((g) => {
    const blk = document.createElement("div");
    blk.className = "group-block";
    blk.innerHTML = `<div class="group-label">Group ${g}</div>`;
    const grid = document.createElement("div");
    grid.className = "team-grid";
    groups[g].forEach((t) => {
      const b = document.createElement("button");
      b.className = "team-chip" + (pinned.has(t.code) ? " pinned" : "");
      b.setAttribute("aria-pressed", pinned.has(t.code));
      b.innerHTML = `${flagHTML(t.code, "tile")}<span class="tname">${t.name}</span><span class="star">⭐ pinned</span>`;
      b.addEventListener("click", () => {
        if (pinned.has(t.code)) {
          pinned.delete(t.code);
          clickSound(420);
        } else {
          pinned.add(t.code);
          cheerSound();
          confetti(26);
        }
        savePins();
        renderAll();
      });
      grid.appendChild(b);
    });
    blk.appendChild(grid);
    el.appendChild(blk);
  });
}

function renderMatchesInto(el, list) {
  el.innerHTML = "";
  if (!list.length) {
    el.innerHTML = `<div class="empty">No teams pinned yet — pick your squads below and their matches will live up here. 🏆</div>`;
    return;
  }
  let lastDay = "";
  let grid = null;
  list.forEach((m) => {
    const day = dayFmt.format(new Date(m.t));
    if (day !== lastDay) {
      lastDay = day;
      const h = document.createElement("div");
      h.className = "day-head";
      h.textContent = day;
      el.appendChild(h);
      grid = document.createElement("div");
      grid.className = "match-list";
      el.appendChild(grid);
    }
    grid.appendChild(matchCard(m));
  });
}

function renderAll() {
  const ups = upcoming();
  heroKey = "";
  renderHero();
  renderYourNext();
  renderMatchesInto(
    document.getElementById("pinnedMatches"),
    pinned.size ? ups.filter((m) => pinned.has(m.h) || pinned.has(m.a)) : []
  );
  const rest = pinned.size ? ups.filter((m) => !(pinned.has(m.h) || pinned.has(m.a))) : ups;
  const allEl = document.getElementById("allMatches");
  renderMatchesInto(allEl, rest);
  const kos = upcomingKO();
  if (kos.length) {
    const h = document.createElement("div");
    h.className = "day-head";
    h.textContent = "Knockout rounds · teams TBD";
    allEl.appendChild(h);
    const grid = document.createElement("div");
    grid.className = "match-list";
    allEl.appendChild(grid);
    kos.slice(0, 12).forEach((k, i) => {
      const d = document.createElement("div");
      d.className = "match-card";
      d.style.setProperty("--stripe", STRIPES[i % STRIPES.length]);
      d.innerHTML = `<div class="mc-top"><span>${k.stage}</span><span>${k.v.split(",")[1] || ""}</span></div>
        <div class="mc-teams"><div class="mc-team"><span class="flag">❔</span><span class="nm">TBD</span></div>
        <span class="mc-vs">VS</span>
        <div class="mc-team"><span class="flag">❔</span><span class="nm">TBD</span></div></div>
        <div class="mc-meta"><span class="mc-time">${timeFmt.format(new Date(k.t))}</span>
        <span style="flex:1;text-align:center">${dayFmt.format(new Date(k.t))} · ${k.v.split(",")[0]}</span><span></span></div>`;
      grid.appendChild(d);
    });
  }
  renderPicker();
}

function syncAudioUI() {
  const mb = document.getElementById("musicBtn");
  const sb = document.getElementById("sfxBtn");
  mb.classList.toggle("off", !musicOn);
  mb.setAttribute("aria-pressed", musicOn);
  sb.classList.toggle("off", !sfxOn);
  sb.setAttribute("aria-pressed", sfxOn);
}

document.getElementById("sfxBtn").addEventListener("click", (e) => {
  sfxOn = !sfxOn;
  localStorage.setItem("wc26-sfx", sfxOn ? "on" : "off");
  syncAudioUI();
  if (sfxOn) clickSound();
});

document.getElementById("musicBtn").addEventListener("click", (e) => {
  musicOn = !musicOn;
  localStorage.setItem("wc26-music", musicOn ? "on" : "off");
  clickSound(520);
  if (musicOn) {
    tryStartMusic();
  } else {
    stopAllMusic();
  }
  syncAudioUI();
});

document.getElementById("trackBtn").addEventListener("click", () => {
  clickSound(560);
  document.getElementById("trackFile").click();
});

document.getElementById("trackFile").addEventListener("change", (e) => {
  const f = e.target.files[0];
  if (!f) return;
  stopAllMusic();
  userAudio = new Audio(URL.createObjectURL(f));
  userAudio.loop = true;
  userAudio.volume = 0.12;
  musicOn = true;
  localStorage.setItem("wc26-music", "on");
  syncAudioUI();
  userAudio.play().catch(() => {});
  confetti(40);
  cheerSound();
});

document.addEventListener(
  "click",
  (e) => {
    if (e.target.closest("button") && !e.target.closest("#sfxBtn")) {
      clickSound(660 + Math.random() * 120);
    }
  },
  true
);

loadPins();
renderAll();
confetti(50);
setInterval(() => {
  renderHero();
  tick();
}, 1000);
setInterval(renderAll, 60000);

syncAudioUI();
if (musicOn) {
  tryStartMusic().then((ok) => {
    if (!ok) {
      const kick = () => {
        tryStartMusic().then((started) => {
          if (started) {
            ["pointerdown", "keydown", "touchstart"].forEach((ev) => removeEventListener(ev, kick));
          }
        });
      };
      ["pointerdown", "keydown", "touchstart"].forEach((ev) => addEventListener(ev, kick));
    }
  });
}
