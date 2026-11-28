/* guard.js — (1) رسالة بدل الشاشة العالقة لو app.js ما اشتغلش  (2) إزالة صور البروفايل المكسورة
   كانوا inline (سكريبت + onerror="this.remove()")؛ اتنقلوا هنا بنفس السلوك بالظبط علشان CSP تقفل الـ inline scripts. */
(function () {
  function msg(html) {
    var s = document.getElementById("splash"); if (!s) return;
    s.innerHTML = '<div style="min-height:100vh;min-height:100dvh;display:grid;place-items:center"><div dir="rtl" style="max-width:520px;padding:28px;text-align:center;font:500 1rem/1.9 system-ui,Tahoma,sans-serif;color:#f4dfa8"><div style="font-size:1.4rem;letter-spacing:.3em;margin-bottom:14px;color:#d4af6a">PHARMILY</div>' + html + '</div></div>';
    s.style.cursor = "default"; s.removeAttribute("aria-busy");
  }
  setTimeout(function () { if (!window.__pharmilyReady) msg('الموقع ما قدرش يحمّل الملفات المطلوبة. اتأكدي من الإنترنت (Firebase بيتحمّل من الإنترنت) وعملي Refresh.'); }, 9000);

  /* بديل onerror="this.remove()" — الـ error event مبيعملش bubble فبنسمعه في مرحلة الـ capture */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.hasAttribute("data-rm")) t.remove();
  }, true);
})();
