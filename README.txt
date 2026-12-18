# LoveSpace — النسخة المطوّرة

## ما يعمل في هذه النسخة
- إنشاء حساب ودخول برقم الهاتف + كلمة مرور دون SMS OTP (الرقم يتحول داخليًا إلى بريد اصطناعي في Firebase Auth).
- دليل بحث عن المستخدمين بالاسم أو الرقم.
- محادثات نصية لحظية عبر Firestore.
- حالة اتصال مباشرة + مؤشر "يكتب الآن".
- صور وتسجيلات صوتية تُرفع إلى Firebase Storage.
- لعبة X/O مشتركة بين الطرفين عبر Firestore.
- مكالمات صوت وفيديو عبر WebRTC وFirestore signaling باستخدام خوادم STUN عامة.
- قفل PIN محلي على الجهاز.
- دعم إشعارات الويب بعد إعداد VAPID ونشر Cloud Function.
- تصميم متجاوب للهاتف والكمبيوتر وPWA.

## إعداد Firebase المطلوب قبل التشغيل
1. في Firebase Console > Authentication > Sign-in method فعّل Email/Password.
2. أنشئ Firestore Database.
3. انشر `firestore.rules` في Firestore > Rules.
4. أنشئ Realtime Database، وانشر `database.rules.json` في Realtime Database > Rules.
5. فعّل Firebase Storage، وانشر `storage.rules` في Storage > Rules.
6. أضف دومين موقعك إلى Authentication > Settings > Authorized domains.
7. استضف الملفات عبر Firebase Hosting أو HTTPS. لا تفتح `index.html` مباشرة بـ `file://`.
8. ارفع كل محتويات مجلد المشروع إلى الاستضافة.

## إشعارات Push
1. Firebase Console > Project settings > Cloud Messaging > Web Push certificates: أنشئ/انسخ مفتاح VAPID.
2. افتح `index.html` واستبدل `PASTE_YOUR_PUBLIC_VAPID_KEY_HERE` بالمفتاح العام.
3. ثبّت Firebase CLI وسجّل الدخول، ثم من مجلد `functions` نفّذ `npm install`.
4. انشر Cloud Function من جذر مشروع Firebase باستخدام `firebase deploy --only functions`.
5. قد تتطلب Cloud Functions تفعيل خطة Blaze وإضافة وسيلة دفع حسب إعدادات حساب Firebase.
6. اسمح بالإشعارات من زر 🔔 داخل التطبيق.

## المكالمات
- المكالمات تعتمد WebRTC وتحتاج إذن الميكروفون/الكاميرا وموقع HTTPS.
- هذه الحزمة تستخدم STUN عام فقط. بعض الشبكات/أجهزة الراوتر تحتاج TURN؛ للحصول على اتصال موثوق أضف بيانات مزود TURN داخل `rtcConfig` في index.html.
- اختبر الاتصال بين جهازين وشبكتين مختلفتين.
- لا تعتبر زر المكالمة ضمانًا لاتصال ناجح في كل الشبكات قبل إضافة TURN.

## مهم بخصوص أرقام الهاتف
- الدخول دون OTP لا يثبت أن المستخدم يملك الرقم. أي شخص قد ينشئ حسابًا باستخدام رقم شخص آخر غير مسجل.
- للبحث بالاسم/الرقم، قواعد Firestore تسمح للحسابات المسجلة بقراءة دليل المستخدمين. هذا يعني أن أرقام الحسابات ظاهرة للمستخدمين المسجلين في هذا المشروع. إذا ستسمح لمستخدمين آخرين بالانضمام، استبدل البحث العام بـ Cloud Function تتحقق من الرقم وتعيد نتيجة محدودة.
- لا تضع Service Account أو Admin SDK credentials داخل ملفات الواجهة.
- مفتاح Firebase Web API في الواجهة ليس سرًا بحد ذاته؛ الحماية تعتمد على قواعد Firebase.

## القفل والخصوصية
- PIN قفل واجهة محلي لهذا المتصفح فقط، وليس تشفيرًا للبيانات ولا بديلًا عن قفل الهاتف.
- هذه النسخة ليست مشفرة تشفيرًا طرفيًا E2E. بيانات Firebase محمية بقواعد الوصول، لكن مزود الخدمة/المشروع يمكنه الوصول إليها وفق صلاحياته.
- راجع القواعد واختبرها في Firebase Emulator قبل مشاركة رابط التطبيق.

## ملفات المشروع
- `index.html`: التطبيق.
- `firestore.rules`: قواعد Firestore.
- `database.rules.json`: قواعد Realtime Database.
- `storage.rules`: قواعد Storage.
- `firebase-messaging-sw.js`: استقبال إشعارات الخلفية.
- `functions/index.js`: إرسال إشعار عند وصول رسالة جديدة.
- `manifest.webmanifest` و`icon.svg`: دعم التثبيت كتطبيق ويب.
- `firebase.json` و`.firebaserc`: إعدادات نشر Firebase Hosting وCloud Functions.
