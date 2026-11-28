/* boot.js — بيشتغل أول حاجة (قبل الرسم) عشان الثيم ما يرمّش.
   كان سكريبت داخل index.html؛ اتنقل لملف خارجي علشان نقدر نقفل الـ inline scripts بالـ CSP (حماية من XSS). */
try { var t = localStorage.getItem("ph_theme2") === "light" ? "light" : "dark"; document.documentElement.dataset.theme = t; }
catch (e) { document.documentElement.dataset.theme = "dark"; }

/* حماية من الـ Clickjacking: لو حد فتح الموقع جوه iframe في موقع تاني، نخفيه ونحاول نفتحه لوحده */
try {
  if (window.top !== window.self) {
    document.documentElement.style.display = "none";
    try { window.top.location.href = window.self.location.href; } catch (e) { /* مسموح بس لو نفس الأصل */ }
  }
} catch (e) { document.documentElement.style.display = "none"; }
