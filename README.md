# LoveSpace

تطبيق مراسلة خاص مبني على Firebase.

## نشر الموقع على Firebase Hosting

1. ثبّت Node.js ثم Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```
2. افتح الطرفية داخل مجلد `LoveSpace` وسجّل الدخول:
   ```bash
   firebase login
   ```
3. تأكد أن المشروع المحدد هو `chat-private-c0d72`:
   ```bash
   firebase use chat-private-c0d72
   ```
4. انشر واجهة الموقع:
   ```bash
   firebase deploy --only hosting
   ```
5. بعد نجاح النشر سيظهر رابط الاستضافة في الطرفية، غالبًا بصيغة:
   `https://chat-private-c0d72.web.app`

## نشر قواعد البيانات والوظائف

بعد مراجعة القواعد وإعداد Firebase Billing/Cloud Functions عند الحاجة:
```bash
firebase deploy --only firestore:rules,database,storage
firebase deploy --only functions
```

## ملاحظات مهمة

- إعدادات Firebase الخاصة بالواجهة ليست بديلًا عن قواعد الأمان. راجع قواعد Firestore وRealtime Database وStorage قبل استقبال مستخدمين.
- تسجيل الدخول برقم الهاتف في هذا المشروع يستخدم بريدًا اصطناعيًا مشتقًا من الرقم وكلمة مرور؛ لا يثبت ملكية رقم الهاتف ولا يرسل رمز تحقق.
- إشعارات Push تتطلب إعداد Web Push VAPID ونشر Cloud Functions.
- مكالمات WebRTC قد تحتاج خادم TURN لتعمل على بعض الشبكات.
- لا يحتوي المشروع على تشفير طرفي E2E؛ لا تستخدمه لتبادل معلومات شديدة الحساسية.
- لا ترفع مفاتيح خدمة Firebase Admin أو ملفات أسرار أو كلمات مرور إلى GitHub.
