# الحماية اللي اتضافت للموقع + اللي لسه عليكي تعمليه

## اتعمل في الكود (من غير ما يتغير أي شكل أو وظيفة)
- **Content-Security-Policy** في `index.html` (وفي `_headers`): الموقع مايقدرش يحمّل سكريبت/صورة/اتصال غير من مصادره وFirebase وGoogle Fonts. ده بيقفل أغلب هجمات الـ XSS، وبيمنع أي حد يحط رابط صورة خارجي في بروفايله عشان يتتبع زوّار الموقع.
- نقل كل السكريبتات الـ inline لملفات (`js/boot.js` و`js/guard.js`) وشيل `onerror=` من الـ HTML (نفس السلوك بالظبط) علشان الـ CSP تشتغل من غير `unsafe-inline` للسكريبت.
- **حماية من Clickjacking**: لو حد حط الموقع جوه iframe في موقع تاني بيتخفّى.
- `noindex` + `robots.txt`: جوجل مايفهرسش الموقع.
- `rel="noopener noreferrer"` على كل اللينكات الخارجية.
- `_headers`: Headers كاملة (HSTS, X-Frame-Options, nosniff, Permissions-Policy, COOP/CORP…) لو الموقع على **Netlify أو Cloudflare Pages**.
- `_config.yml`: بيمنع GitHub Pages من نشر ملفات الإرشادات و`firestore.rules`.

## مهم تعرفيه (حدود حقيقية)
1. **GitHub Pages مابيسمحش بـ HTTP headers.** فالـ CSP شغالة عن طريق `<meta>` (كويسة)، لكن `frame-ancestors` وHSTS مش هيشتغلوا. للحماية الكاملة: انشري على Cloudflare Pages أو Netlify (بيقروا `_headers` لوحدهم)، أو حطي Cloudflare (مجاني) قدام الدومين.
2. **كود الدفعة (`Pharmily16`) وقايمة الأسامي موجودين في `data.js`** — أي حد يفتح الموقع يقدر يشوفهم. ده مش عيب في الكود، ده طبيعة أي موقع ستاتيك: مفيش سيرفر يخبّي السر. ومعناه إن أي حد يعرف الكود يقدر يسجّل (حتى من غير فتح الموقع، عن طريق Firebase API). الحل الحقيقي: **App Check** (تحت) + تغيير الكود، ولو عايزة قفل كامل أعملك تعديل في `firestore.rules` يتحقق من الكود من ناحية السيرفر (محتاج تجربة على مشروعك الحقيقي، فمعدلتوش من غير ما أتأكد معاكي).
3. **ما لمستش `firestore.rules`** — القواعد الحالية كويسة (محتاجة تسجيل دخول، كل واحد يعدّل بياناته بس، الشات بين الاتنين بس).
4. ما ضفتش SRI (بصمة) لسكريبتات Firebase لأني ماقدرتش أحمّلها هنا أحسبها، وبصمة غلط هتوقف الموقع.

## اعمليها في Firebase / Google Cloud (10 دقايق — أهم خطوة)
1. **Google Cloud Console ← APIs & Services ← Credentials ← الـ API key بتاع Firebase ← Application restrictions: Websites**، وضيفي دومين موقعك بس (`https://اسمك.github.io/*`).
2. **Firebase ← App Check**: سجّلي الموقع بـ reCAPTCHA v3/Enterprise وفعّلي Enforce على Firestore وAuthentication (ده اللي بيمنع أي سكريبت بره موقعك يكلم الداتا بيز). ابعتيلي الـ site key وأنا أركّبه في الكود.
3. **Authentication ← Settings ← Authorized domains**: سيبي دومينك بس.
4. **Authentication ← Settings**: فعّلي *Email enumeration protection*.
5. حساب الأدمن: اعمليه من **Firebase Console ← Authentication ← Add user** (الإيميل في `ADMIN_SETUP_AR.md`) بباسورد طويل، وماتستخدميش "أول مرة" في الموقع.
6. غيّري كود الدفعة (`PASSWORD` في `data.js`) لو اتشارك برّه الدفعة.
7. **Billing ← Budgets & alerts** حطي حد صرف صغير عشان أي إساءة استخدام تتنبه بسرعة.
8. **ما تحطيش الـ repo public لو فيه ملفات حساسة**؛ ومتنسيش إن الأدمن (`fadl_mummy`) ظاهر في `app.js`، فباسورد قوي إجباري.
