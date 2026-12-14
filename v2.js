/* ==========================================================
   EDIT THIS BLOCK TO CUSTOMISE
   ========================================================== */
const CONFIG = {
  // Optional RSVP via WhatsApp. Number with country code, no + or spaces
  // (India example: "919876543210"). Leave "" to hide the RSVP section.
  rsvpWhatsApp: "",
  countdownTo: "2027-03-19T00:00:00+05:30",
  nikah: {
    title: "Nikah of Syed Asif & Sania Begum",
    location: "Masjid-e-Bilal",
    mapUrl: "https://maps.app.goo.gl/oKKSX39Zmf3D1sst5",
    date: "20270319",
    note: "After Namaz-e-Jumma"
  },
  valima: {
    title: "Valima of Syed Asif & Sania Begum",
    location: "Kaunain Palace",
    mapUrl: "https://maps.app.goo.gl/sUKkd6YJQ3QSzHEV6?g_st=ac",
    start: "20270321T200000",
    end: "20270321T230000"
  }
};
/* ========================================================== */

history.scrollRestoration = "manual";
window.scrollTo(0, 0);

/* ---------- Place the tap target exactly on the wax seal in cover.jpg ---------- */
const COVER = { w: 941, h: 1672, cx: 471, cy: 820, d: 248 }; // size of cover.jpg and the seal inside it (pixels)
function placeSeal() {
  const vw = innerWidth, vh = innerHeight, k = Math.max(vw / COVER.w, vh / COVER.h);
  const ox = (vw - COVER.w * k) / 2, oy = (vh - COVER.h * k) / 2, g = document.getElementById("gate").style;
  g.setProperty("--sx", ox + COVER.cx * k + "px");
  g.setProperty("--sy", oy + COVER.cy * k + "px");
  g.setProperty("--sd", COVER.d * k + "px");
}
placeSeal(); addEventListener("resize", placeSeal);

/* ---------- Falling petals ---------- */
const Petals = (function () {
  const c = document.getElementById("petals"), x = c.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cols = ["#e8a9b5", "#f6d5da", "#fff4ea", "#b02a52", "#e8cd85"];
  let w, h, d, P = [], on = false;
  function size() { d = Math.min(devicePixelRatio || 1, 2); w = c.width = innerWidth * d; h = c.height = innerHeight * d; }
  function make(top) {
    return { x: Math.random() * w, y: top ? -20 * d : Math.random() * h, s: (Math.random() * 6 + 7) * d,
      r: Math.random() * 6.28, vr: (Math.random() - .5) * .04, vy: (Math.random() * .7 + .5) * d,
      ph: Math.random() * 6.28, sw: Math.random() * .02 + .008, col: cols[(Math.random() * cols.length) | 0] };
  }
  size(); addEventListener("resize", size);
  const N = reduce ? 10 : 22;
  for (let i = 0; i < N; i++) P.push(make(false));
  function frame() {
    x.clearRect(0, 0, w, h);
    if (on) for (const p of P) {
      p.y += p.vy; p.ph += p.sw; p.x += Math.sin(p.ph) * 1.1 * d; p.r += p.vr;
      if (p.y > h + 30) Object.assign(p, make(true));
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, Math.abs(Math.cos(p.ph * 2)) * .6 + .4);
      x.fillStyle = p.col; x.globalAlpha = .88; x.beginPath();
      x.moveTo(0, -p.s); x.bezierCurveTo(p.s * .8, -p.s * .6, p.s * .8, p.s * .5, 0, p.s);
      x.bezierCurveTo(-p.s * .8, p.s * .5, -p.s * .8, -p.s * .6, 0, -p.s); x.fill(); x.restore();
    }
    requestAnimationFrame(frame);
  }
  frame();
  return { start() { on = true; } };
})();

/* ---------- Scroll reveal ---------- */
let io;
function startReveal() {
  io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));
}

/* ---------- Open the envelope ---------- */
document.getElementById("sealBtn").addEventListener("click", () => {
  const seal = document.getElementById("sealBtn");
  seal.style.transform = "scale(1.25) rotate(8deg)"; seal.style.opacity = "0";
  document.body.classList.add("opened");
  startMusic(); Petals.start();
  setTimeout(startReveal, 1500);
  setTimeout(() => document.documentElement.classList.remove("locked"), 1800);
  setTimeout(() => document.getElementById("gate").classList.add("gone"), 3200);
});

/* ---------- Countdown ---------- */
(function () {
  const t = new Date(CONFIG.countdownTo).getTime();
  const el = { d: document.getElementById("cd"), h: document.getElementById("ch"), m: document.getElementById("cm"), s: document.getElementById("cs") };
  function tick() {
    const diff = t - Date.now();
    if (diff <= 0) { document.getElementById("count").hidden = true; document.getElementById("done").hidden = false; return; }
    const S = Math.floor(diff / 1000);
    el.d.textContent = Math.floor(S / 86400);
    el.h.textContent = String(Math.floor((S % 86400) / 3600)).padStart(2, "0");
    el.m.textContent = String(Math.floor((S % 3600) / 60)).padStart(2, "0");
    el.s.textContent = String(S % 60).padStart(2, "0");
  }
  tick(); setInterval(tick, 1000);
})();

/* ---------- Add to calendar (.ics) ---------- */
function icsEscape(s) { return s.replace(/([,;])/g, "\\$1"); }
function buildICS(ev, allDay) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invite//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    "UID:" + Date.now() + Math.random().toString(16).slice(2) + "@wedding-invite", "DTSTAMP:" + stamp];
  if (allDay) {
    const nx = new Date(Date.UTC(+ev.date.slice(0, 4), +ev.date.slice(4, 6) - 1, +ev.date.slice(6, 8) + 1));
    L.push("DTSTART;VALUE=DATE:" + ev.date, "DTEND;VALUE=DATE:" + nx.toISOString().slice(0, 10).replace(/-/g, ""));
  } else L.push("DTSTART:" + ev.start, "DTEND:" + ev.end);
  L.push("SUMMARY:" + icsEscape(ev.title), "LOCATION:" + icsEscape(ev.location),
    "DESCRIPTION:" + icsEscape((ev.note ? ev.note + ". " : "") + "Map: " + ev.mapUrl), "END:VEVENT", "END:VCALENDAR");
  return L.join("\r\n");
}
document.querySelectorAll("[data-cal]").forEach((b) => b.addEventListener("click", () => {
  const k = b.dataset.cal, a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([buildICS(CONFIG[k], k === "nikah")], { type: "text/calendar" }));
  a.download = k + ".ics"; document.body.appendChild(a); a.click(); a.remove();
}));

/* ---------- Share ---------- */
(function () {
  const url = location.href.split("#")[0];
  const msg = "Assalamu Alaikum 🌙\nYou are warmly invited to the wedding of Syed Asif & Sania Begum.\n\n" +
    "Nikah: Friday, 19 March 2027 (after Namaz-e-Jumma)\nValima: Sunday, 21 March 2027, 8:00 PM\n\n" + url;
  document.getElementById("waShare").href = "https://wa.me/?text=" + encodeURIComponent(msg);
  const btn = document.getElementById("copyLink");
  btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(url); btn.textContent = "Link Copied ✓"; }
    catch (e) { prompt("Copy this link:", url); }
    setTimeout(() => (btn.textContent = "Copy Link"), 2200);
  });
})();

/* ---------- Optional RSVP ---------- */
(function () {
  if (!CONFIG.rsvpWhatsApp) return;
  document.getElementById("rsvp").hidden = false;
  document.getElementById("rBtn").addEventListener("click", () => {
    const name = document.getElementById("rName").value.trim() || "A guest", parts = [];
    if (document.getElementById("rNikah").checked) parts.push("Nikah (19 March)");
    if (document.getElementById("rValima").checked) parts.push("Valima (21 March)");
    const text = parts.length
      ? "Assalamu Alaikum, this is " + name + ". InshaAllah I will attend: " + parts.join(" & ") + "."
      : "Assalamu Alaikum, this is " + name + ". Sorry, I will not be able to attend. Duas for you both.";
    window.open("https://wa.me/" + CONFIG.rsvpWhatsApp + "?text=" + encodeURIComponent(text), "_blank");
  });
})();

/* ---------- Background music (uses the same music.mp3 as the first invite) ---------- */
const bgm = document.getElementById("bgm"), musicBtn = document.getElementById("musicBtn");
let wantMusic = false;
function setMusicUI(on) { musicBtn.classList.toggle("playing", on); musicBtn.classList.toggle("off", !on); }
function startMusic() {
  bgm.preload = "auto"; bgm.volume = 0;
  const p = bgm.play(); if (!p) return;
  p.then(() => {
    wantMusic = true; musicBtn.hidden = false; setMusicUI(true);
    let v = 0; const f = setInterval(() => { v = Math.min(v + 0.04, 0.55); bgm.volume = v; if (v >= 0.55) clearInterval(f); }, 150);
  }).catch(() => {});
}
bgm.addEventListener("loadedmetadata", () => { musicBtn.hidden = false; setMusicUI(!bgm.paused); });
bgm.addEventListener("error", () => { musicBtn.hidden = true; });
musicBtn.addEventListener("click", () => {
  if (bgm.paused) { bgm.volume = 0.55; bgm.play().catch(() => {}); wantMusic = true; setMusicUI(true); }
  else { bgm.pause(); wantMusic = false; setMusicUI(false); }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) bgm.pause(); else if (wantMusic) bgm.play().catch(() => {});
});
