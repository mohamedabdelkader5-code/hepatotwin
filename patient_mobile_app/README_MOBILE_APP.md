# دليل مطور تطبيق المريض (HepatoTwin Patient Mobile App)

تطبيق مخصص للمرضى لمتابعة التوأم الرقمي للكبد، الخطة الغذائية، التحاليل المخبرية، ومواعيد العيادة.

---

## 🎯 دور التطبيق والفصل عن الويب:
* **موقع الويب (`doctor.html` / `login.html`):** أصبح مخصصاً فقط للأطباء والكوادر الطبية والبحثية لإدارة المرضى ومحاكاة التوأم الرقمي وإصدار الخطط العلاجية.
* **تطبيق الموبايل (`patient_mobile_app/`):** مخصص بالكامل للمريض لعرض خطته العلاجية، نتائج التحاليل، مؤشر التليف، التنبيه بالمواعيد، والالتزام اليومي.

---

## 🔗 الربط المشترك بقاعدة البيانات (MongoDB Atlas):
يشترك كل من موقع الويب وتطبيق الموبايل في نفس قاعدة البيانات السحابية الحية:
* **قاعدة البيانات:** `hepatotwin_prod` على **MongoDB Atlas**
* **المجموعات المشتركة:**
  * `patients`: يتم تحديث بيانات المريض من الطبيب على الويب وتنعكس تلقائياً في تطبيق الموبايل.
  * `clinical_visits`: سجل الزيارات والتحاليل التاريخية وتطور إنزيمات ALT و AST.
  * `access_logs`: سجل الدخول ومتابعة نشاط المريض.

### نقاط الـ API المستخدمة في التطبيق:
1. `POST /api/login` (توثيق المريض):
   ```json
   { "role": "patient", "username": "ht.mahmoud", "password": "patient123" }
   ```
2. `GET /api/patients` (جلب أحدث التحديثات والخطة من الطبيب).
3. `PUT /api/patients` (تحديث التزام المريض بالجرعات والمهام اليومية).

---

## 🛠️ خيارات بناء تطبيق الموبايل (Native Build Options):

### الخيار 1: تحويل التطبيق الحالي مباشرة إلى Android APK عبر Capacitor (الأسرع والأسهل)
التطبيق مبني بالفعل بمعايير الـ Mobile App ومتجاوب كلياً مع شاشات الهواتف. لتحويله لتطبيق أندرويد حقيقي:
```bash
# داخل مجلد patient_mobile_app
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "HepatoTwin Patient" "com.hepatotwin.patient" --web-dir "."
npx cap add android
npx cap open android
```
سيفتح لك مشروع Android Studio ويمكنك استخراج ملف الـ APK فوراً.

### الخيار 2: استخدام Flutter أو React Native
إذا كان المطور سيبني الواجهات بـ Flutter أو React Native، يمكنه استلهام نفس الـ Design System (الألوان الغامقة `#070c18` ولمسات الـ Teal `#00f0ff` وخط `IBM Plex Sans Arabic`).
* هيكل الـ State Management المطلوب:
  * `PatientBloc` أو `PatientProvider`: للاتصال بـ `POST /api/login` و `GET /api/patients`.
  * `TwinSimulationWidget`: لعرض المقارنة بين قبل وبعد العلاج.
  * `AdherenceTracker`: لتسجيل مهام الحمية والأدوية اليومية.
