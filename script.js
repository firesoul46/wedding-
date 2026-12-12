/* ==========================================================
   EDIT THIS BLOCK TO CUSTOMISE
   ========================================================== */
const CONFIG = {
  // Optional RSVP via WhatsApp. Put a number with country code, no + or spaces
  // (example for India: "919876543210"). Leave "" to hide the RSVP section.
  rsvpWhatsApp: "",

  // Countdown target: start of the Nikah day (India time)
  countdownTo: "2027-03-19T00:00:00+05:30",

  nikah: {
    title: "Nikah of Syed Asif & Sania Begum",
    location: "Masjid-e-Bilal",
    mapUrl: "https://maps.app.goo.gl/oKKSX39Zmf3D1sst5",
    date: "20270319",          // all-day because time is "after Namaz-e-Jumma"
    note: "After Namaz-e-Jumma"
  },
  valima: {
    title: "Valima of Syed Asif & Sania Begum",
    location: "Kaunain Palace",
    mapUrl: "https://maps.app.goo.gl/sUKkd6YJQ3QSzHEV6?g_st=ac",
    start: "20270321T200000",  // 8:00 PM
    end: "20270321T230000"
  }
};
/* ========================================================== */

history.scrollRestoration = "manual";
window.scrollTo(0, 0);

/* ---------- Gold dust / sparkles ---------- */
(function () {
  const c = document.getElementById("dust");
  const x = c.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, d, P = [];

  function size() {
    d = Math.min(window.devicePixelRatio || 1, 2);
    w = c.width = innerWidth * d;
    h = c.height = innerHeight * d;
  }
  function make(randomY) {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 10,
      r: (Math.random() * 1.6 + 0.4) * d,
      vy: (Math.random() * 0.35 + 0.1) * d,
      vx: (Math.random() - 0.5) * 0.15 * d,
      ph: Math.random() * Math.PI * 2,
      sp: Math.random() * 0.03 + 0.01
    };
  }
  size();
  const N = reduce ? 25 : 80;
  for (let i = 0; i < N; i++) P.push(make(true));
  addEventListener("resize", size);

  (function frame() {
    x.clearRect(0, 0, w, h);
    for (const p of P) {
      p.y -= p.vy; p.x += p.vx; p.ph += p.sp;
      if (p.y < -10) Object.assign(p, make(false));
      const a = 0.25 + 0.65 * Math.abs(Math.sin(p.ph));
      x.fillStyle = "rgba(255," + (190 + (p.r * 20) % 50) + ",110," + a + ")";
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832); x.fill();
    }
    requestAnimationFrame(frame);
  })();
})();

/* ---------- Scroll reveal (starts after curtains open) ---------- */
let io;
function startReveal() {
  io = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));
}

/* ---------- Open the curtains ---------- */
document.getElementById("openBtn").addEventListener("click", () => {
  document.body.classList.add("opened");
  startReveal();
  startMusic();
  setTimeout(() => document.documentElement.classList.remove("locked"), 1400);
  setTimeout(() => document.querySelectorAll(".curtain,.splash").forEach((e) => e.classList.add("gone")), 3200);
});

/* ---------- Envelope ---------- */
const env = document.getElementById("env");
function openEnv() {
  if (env.classList.contains("open")) return;
  env.classList.add("open");
  env.removeAttribute("role");
  document.getElementById("envHint").style.visibility = "hidden";
  setTimeout(() => {
    const l = document.getElementById("letter");
    l.classList.add("show");
    setTimeout(() => l.scrollIntoView({ behavior: "smooth", block: "center" }), 500);
  }, 1300);
}
env.addEventListener("click", openEnv);
env.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnv(); } });

/* ---------- Calendar: March 2027 ---------- */
(function () {
  const wrap = document.getElementById("cal");
  const first = new Date(2027, 2, 1).getDay(); // 1 = Monday
  const days = 31;
  let html = '<div class="grid">';
  "SMTWTFS".split("").forEach((l) => (html += '<div class="wd">' + l + "</div>"));
  for (let i = 0; i < first; i++) html += "<div></div>";
  for (let n = 1; n <= days; n++) {
    const mark = n === 19 || n === 21;
    html += '<div class="d' + (mark ? " mark" : "") + '"><span>' + n + "</span></div>";
  }
  wrap.innerHTML = html + "</div>";
})();

/* ---------- Countdown ---------- */
(function () {
  const t = new Date(CONFIG.countdownTo).getTime();
  const el = { d: document.getElementById("cd"), h: document.getElementById("ch"), m: document.getElementById("cm"), s: document.getElementById("cs") };
  function tick() {
    let diff = t - Date.now();
    if (diff <= 0) {
      document.getElementById("count").hidden = true;
      document.getElementById("done").hidden = false;
      return;
    }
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
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invite//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    "UID:" + Date.now() + Math.random().toString(16).slice(2) + "@wedding-invite",
    "DTSTAMP:" + stamp
  ];
  if (allDay) {
    const next = new Date(Date.UTC(+ev.date.slice(0, 4), +ev.date.slice(4, 6) - 1, +ev.date.slice(6, 8) + 1));
    const nd = next.toISOString().slice(0, 10).replace(/-/g, "");
    lines.push("DTSTART;VALUE=DATE:" + ev.date, "DTEND;VALUE=DATE:" + nd);
  } else {
    lines.push("DTSTART:" + ev.start, "DTEND:" + ev.end);
  }
  lines.push(
    "SUMMARY:" + icsEscape(ev.title),
    "LOCATION:" + icsEscape(ev.location),
    "DESCRIPTION:" + icsEscape((ev.note ? ev.note + ". " : "") + "Map: " + ev.mapUrl),
    "END:VEVENT", "END:VCALENDAR"
  );
  return lines.join("\r\n");
}
function downloadFile(name, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" }));
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
}
document.querySelectorAll("[data-cal]").forEach((b) =>
  b.addEventListener("click", () => {
    const k = b.dataset.cal;
    downloadFile(k + ".ics", buildICS(CONFIG[k], k === "nikah"));
  })
);

/* ---------- Share ---------- */
(function () {
  const url = location.href.split("#")[0];
  const msg =
    "Assalamu Alaikum 🌙\nYou are warmly invited to the wedding of Syed Asif & Sania Begum.\n\n" +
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
  const sec = document.getElementById("rsvp");
  sec.hidden = false;
  document.getElementById("rBtn").addEventListener("click", () => {
    const name = document.getElementById("rName").value.trim() || "A guest";
    const parts = [];
    if (document.getElementById("rNikah").checked) parts.push("Nikah (19 March)");
    if (document.getElementById("rValima").checked) parts.push("Valima (21 March)");
    const text = parts.length
      ? "Assalamu Alaikum, this is " + name + ". InshaAllah I will attend: " + parts.join(" & ") + "."
      : "Assalamu Alaikum, this is " + name + ". Sorry, I will not be able to attend. Duas for you both.";
    window.open("https://wa.me/" + CONFIG.rsvpWhatsApp + "?text=" + encodeURIComponent(text), "_blank");
  });
})();

/* ---------- Background music (optional: add music.mp3 next to index.html) ---------- */
const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");
let wantMusic = false;
function setMusicUI(on) {
  musicBtn.classList.toggle("playing", on);
  musicBtn.classList.toggle("off", !on);
}
function startMusic() {
  bgm.preload = "auto";
  bgm.volume = 0;
  const p = bgm.play();
  if (!p) return;
  p.then(() => {
    wantMusic = true;
    musicBtn.hidden = false;
    setMusicUI(true);
    let v = 0; // gentle fade-in
    const f = setInterval(() => { v = Math.min(v + 0.04, 0.55); bgm.volume = v; if (v >= 0.55) clearInterval(f); }, 150);
  }).catch(() => { /* no music file or blocked: stay silent */ });
}
musicBtn.addEventListener("click", () => {
  if (bgm.paused) { bgm.volume = 0.55; bgm.play(); wantMusic = true; setMusicUI(true); }
  else { bgm.pause(); wantMusic = false; setMusicUI(false); }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) bgm.pause();
  else if (wantMusic) bgm.play().catch(() => {});
});
