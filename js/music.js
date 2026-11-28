/* =========================================================
   music.js — موسيقى الخلفية
   - بتحاول تشغّل الموسيقى أول ما الموقع يفتح. المتصفحات (خصوصًا الموبايل/آيفون) بتمنع الصوت التلقائي
     قبل أول لمسة، فلو اتمنعت: أول لمسة/ضغطة في أي مكان بتشغّلها فورًا.
   - زرار عايم (🎵) تقدر توقفها وتشغلها منه براحتك. لو وقفتها بإيدك مش هترجع تشتغل لوحدها.
   - بتتوقف لما تطلع من الموقع/تقفل الشاشة، وبترجع لما ترجع (لو كانت شغالة).
   الملف والصوت بيتظبطوا من أول data.js (MUSIC_FILE / MUSIC_VOLUME).
   ========================================================= */
(() => {
  "use strict";
  const SRC = typeof MUSIC_FILE === "string" ? MUSIC_FILE.trim() : "audio/music.mp3";
  const VOL = typeof MUSIC_VOLUME === "number" ? Math.min(1, Math.max(0, MUSIC_VOLUME)) : 0.5;
  const btn = document.getElementById("musicBtn");
  if (!btn) return;
  if (!SRC) { btn.hidden = true; return; }            // MUSIC_FILE = "" يعني من غير موسيقى

  const a = new Audio();
  a.loop = true; a.preload = "auto"; a.setAttribute("playsinline", "");
  let userPaused = false, resumeAfterHidden = false, failed = false, raf = 0;

  const setVol = v => { try { a.volume = v; } catch (_) { /* iOS: الصوت بيتحكم فيه الجهاز */ } };
  const ui = () => {
    const on = !a.paused && !failed;
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", String(on));
    const label = failed ? "ملف الموسيقى مش موجود · Music file missing" : on ? "إيقاف الموسيقى · Pause music" : "تشغيل الموسيقى · Play music";
    btn.setAttribute("aria-label", label); btn.title = label;
  };
  const fadeIn = ms => {
    cancelAnimationFrame(raf); const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms); setVol(VOL * k); if (k < 1) raf = requestAnimationFrame(step); };
    setVol(0); raf = requestAnimationFrame(step);
  };
  async function start() {
    if (failed) return false;
    try { setVol(0); await a.play(); fadeIn(1800); ui(); return true; }
    catch (_) { ui(); return false; }                  // NotAllowedError = المتصفح مانع الصوت التلقائي
  }

  a.addEventListener("error", () => { failed = true; btn.disabled = true; disarm(); ui(); console.info("[music] مفيش ملف على:", SRC, "— حط الأغنية هناك."); });
  a.addEventListener("play", ui); a.addEventListener("pause", ui);
  a.src = SRC;

  /* لو المتصفح منع التشغيل التلقائي: أول تفاعل حقيقي (لمس/ضغط/كيبورد) بيشغّلها */
  const EVT = ["pointerup", "touchend", "click", "keydown"];
  const onGesture = e => {
    if (userPaused || failed || !a.paused) return disarm();
    if (btn.contains(e.target)) return;                // ضغطة الزرار نفسه بيتعامل معاها handler الزرار
    start().then(ok => { if (ok) disarm(); });
  };
  const arm = () => EVT.forEach(n => document.addEventListener(n, onGesture, { capture: true, passive: true }));
  const disarm = () => EVT.forEach(n => document.removeEventListener(n, onGesture, { capture: true }));

  btn.addEventListener("click", async () => {
    if (failed) return;
    if (a.paused) { userPaused = false; await start(); }
    else { userPaused = true; a.pause(); disarm(); }
    ui();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { resumeAfterHidden = !a.paused; if (resumeAfterHidden) a.pause(); }
    else if (resumeAfterHidden && !userPaused) { resumeAfterHidden = false; start(); }
  });

  ui();
  start().then(ok => { if (!ok && !failed) arm(); });
})();
