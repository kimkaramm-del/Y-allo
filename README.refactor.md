# Y-allo — Refactor / Kakao-like features

هذا الفرع refactor/src-kakao يحتوي على scaffold وتحديثات لبدء تحويل الواجهة لتصبح أقرب إلى شكل KakaoTalk ودعم ميزات:
- إرسال/استقبال فيديو (واجهة رفع وعرض) — حاليًا عبر URL.createObjectURL لمعاينة محلية
- ستوريات (محلية مع expiry metadata)
- Theme editor مع حفظ محلي (localStorage)
- Twemoji integration (موحّد الإيموجي)
- إعدادات جاهزة لـ Firebase (placeholders)
- Tailwind CSS مُمكّن للمشروع

ملفّات مهمة أُضيفت:
- tailwind.config.cjs, postcss.config.cjs
- src/styles/tailwind.css (يستورد theme.css)
- src/lib/firebase.ts (مُهيأ للتكامل مع Firebase — تحتاج لتثبيت الحزمة وإضافة متغيرات البيئة)
- src/lib/twemoji.js (مساعد لتفريغ الإيموجي عبر Twemoji)
- tsconfig.json (يسهّل تحويل تدريجي إلى TypeScript)

تشغيل محلي مقترح:
1) تثبيت الحزم
   - npm i
   - npm i -D tailwindcss postcss autoprefixer
   - npx tailwindcss init -p  # (الملفات الموجودة متوافقة)
   - npm i firebase
   - npm i twemoji (اختياري)

2) إعداد متغيرات البيئة (في .env)

VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...

3) تشغيل:
   - npm run dev

ملاحظات:
- بعد تزويد Firebase config سأكمل الربط الحقيقي لمصادقة Google/Phone، رفع الفيديو إلى Storage، و Firestore للرسائل والستوريات.
- لإظهار إيموجي موحّد: أضف سكربت Twemoji في index.html أو استورد الحزمة واستخدم src/lib/twemoji.js لاستدعائها.

