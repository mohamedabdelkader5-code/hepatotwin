# دليل المطور لربط منصة الويب بقاعدة البيانات وتطبيق الموبايل
# HepatoTwin Web Platform — Developer Integration Guide

مرحباً بك! يحتوي هذا المجلد (`HepatoTwin_Web_Bundle`) على كافة ملفات واجهات الويب (Frontend)، الـ API Serverless، إعدادات قاعدة البيانات (MongoDB Atlas)، ومخططات الـ ERD والـ Architecture لمشروع **HepatoTwin**.

---

## 📁 محتويات المجلد (Folder Structure)

```text
HepatoTwin_Web_Bundle/
├── index.html                       # الصفحة الرئيسية وموقع العرض والتعريف بالمنصة
├── login.html                       # صفحة تسجيل الدخول (Doctor / Patient Portal)
├── doctor.html                      # لوحة تحكم الطبيب الرئيسية (Doctor Workstation & Patient Viewer)
├── contact.html                     # صفحة التواصل وحجز الاستشارات
├── about.html                       # صفحة من نحن ورؤية المشروع
├── platform.html                    # إعادة توجيه لقسم المنصة
├── science.html                     # إعادة توجيه للأساس العلمي للمشروع
├── doctor-dashboard.html            # واجهة تفاعلية بديلة لتحليلات الطبيب
├── legacy-portal.html               # البوابة التاريخية الموسعة للبيانات
├── hepatotwin-architecture.html     # صفحة تفاعلية لاستعراض معمارية النظام
├── hepatotwin-spatial-dashboard.html# لوحة تحكم محاكاة الكبد ثلاثية الأبعاد
├── view_diagrams.html               # صفحة مخصصة لعرض مخططات النظام
│
├── assets/
│   ├── css/
│   │   ├── main.css                 # التنسيقات الرئيسية لموقع الويب
│   │   └── doctor.css               # تنسيقات لوحة تحكم الطبيب
│   ├── js/
│   │   ├── main.js                  # منطق التفاعل، الأنيميشن، والنماذج
│   │   ├── doctor-app.js            # المنطق البرمجي لإدارة المرضى ومحاكاة التوأم الرقمي
│   │   ├── doctor-data.js           # البيانات الافتراضية وهياكل السجلات الطبية
│   │   ├── i18n.js                  # نظام دعم اللغتين (العربية / الإنجليزية)
│   │   ├── study-session.js         # جلسات الفحص والمحاكاة
│   │   └── study-store.js           # تخزين حالة الجلسة محلياً
│   └── img/                         # الشعارات، الأيقونات، والصور التوضيحية
│
├── api/                             # دوال الـ Backend (Serverless Node.js)
│   ├── login.js                     # نقطة نهاية تسجيل الدخول والتوثيق والربط بـ MongoDB
│   └── patients.js                  # نقاط نهاية جلب وإضافة وتحديث بيانات المرضى في MongoDB
│
├── mongodb_data/                    # بيانات أولية جاهزة للاستيراد (JSON Seed Data)
│   ├── doctors.json                 # بيانات الأطباء الافتراضية
│   ├── patients.json                # بيانات المرضى مع المعرفات الطبية (MRN)
│   └── clinical_visits.json         # زيارات العيادة والتحاليل والمؤشرات الحيوية
│
├── MONGODB_GUIDE.md                 # الدليل الكامل لبيانات الاتصال بقاعدة بيانات MongoDB Atlas السحابية
├── upload_to_mongodb.py             # سكربت بايثون لرفع ومزامنة البيانات مع السحابة
├── package.json                     # إعدادات الاعتماديات (MongoDB Client)
├── vercel.json                      # إعدادات النشر على Vercel وإعادة توجيه المسارات
├── HepatoTwin_Architecture.svg      # مخطط المعمارية بصيغة SVG
├── HepatoTwin_Architecture.drawio   # مخطط المعمارية قابل للتعديل على Draw.io
└── HepatoTwin_ERD.drawio            # مخطط العلاقات وقاعدة البيانات ERD قابل للتعديل
```

---

## 🗄️ بيانات قاعدة البيانات الحالية (MongoDB Atlas)

تم تجهيز قاعدة بيانات سحابية حية مسبقاً وتعمل بالفعل:
* **مزود الخدمة:** MongoDB Atlas (AWS Cloud)
* **اسم قاعدة البيانات (Database):** `hepatotwin_prod`
* **رابط الاتصال (Connection String URI):**
  ```text
  mongodb+srv://mohamedkador549_db_user:uU7ksfJqkDyJIznf@cluster0.qukm3ui.mongodb.net/hepatotwin_prod?retryWrites=true&w=majority
  ```
* **المجموعات الرئيسية (Collections):**
  1. `doctors`: سجلات وحسابات الأطباء (Email, Password, Name, Specialization).
  2. `patients`: سجلات المرضى والبيانات الديموغرافية والسريرية والـ MRN.
  3. `clinical_visits`: تفاصيل الزيارات والتحاليل ونتائج فحوصات الكبد.
  4. `access_logs`: سجل التدقيق ومتابعة محاولات تسجيل الدخول والعمليات.

> تفاصيل إضافية وحسابات الدخول التجريبية موجودة بالتفصيل في ملف [MONGODB_GUIDE.md](file:///d:/Graduation%20project/HepatoTwin_Web_Bundle/MONGODB_GUIDE.md).

---

## 🔌 نقاط النهاية الحالية (API Endpoints) وكيفية ربطها بالتطبيق (App Integration)

الـ API مكتوب كـ Serverless Functions جاهز للعمل على Vercel أو النقل لأي سيرفر Express/Node.js أو FastAPI:

### 1. توثيق الدخول (Authentication)
* **المسار:** `POST /api/login`
* **جسم الطلب (Body JSON):**
  ```json
  {
    "role": "doctor", 
    "username": "ahmed.tarek@hepatotwin.com",
    "password": "doctor123"
  }
  ```
* **الاستجابة الناجحة (Response 200):**
  ```json
  {
    "success": true,
    "role": "doctor",
    "user": {
      "name": "Dr. Ahmed Tarek",
      "email": "ahmed.tarek@hepatotwin.com",
      "title": "Consultant Hepatologist"
    },
    "message": "تم تسجيل الدخول وتوثيقه في MongoDB Atlas بنجاح"
  }
  ```

### 2. جلب وتحديث بيانات المرضى (Patients & Clinical Visits)
* **المسار:** `GET /api/patients` (جلب جميع المرضى والزيارات)
* **المسار:** `POST /api/patients` (إضافة مريض جديد)
* **المسار:** `PUT /api/patients` (تحديث بيانات مريض أو مزامنة جماعية)

---

## 📱 خطة الربط مع تطبيق الموبايل (Mobile App Integration)

إذا كان الشخص سيقوم ببناء تطبيق الموبايل (Flutter / React Native / Native):
1. **قاعدة البيانات المشتركة:** يمكن للموبايل الاتصال بنفس قاعدة البيانات السحابية (MongoDB Atlas) عبر الـ REST API أعلاه، أو بناء Backend موحد يخدم كلاً من الويب والموبايل.
2. **سجلات المرضى:** الواجهة في `doctor.html` و `assets/js/doctor-app.js` مهيأة لإرسال واستقبال التحديثات من نفس الـ Schema المستخدم في `mongodb_data/patients.json`.
3. **التوأم الرقمي (Digital Twin):** المتغيرات الطبية الأساسية (Fibrosis Stage, Child-Pugh, MELD-Na, Portal Pressure) متوافقة تماماً بين واجهة الويب ومخطط الـ ERD.

---

## 🚀 كيفية تشغيل واجهات الويب محلياً (Local Development)

### خيار 1: تشغيل الصفحات كـ Static Files
يمكنك فتح `index.html` أو `login.html` مباشرة باستخدام أي متصفح، أو عبر إضافة **Live Server** في VS Code.

### خيار 2: تشغيل الـ API وقاعدة البيانات محلياً مع Vercel CLI
```bash
npm install
npx vercel dev
```
سيبدأ السيرفر المحلي على `http://localhost:3000` وستعمل نقاط النهاية `/api/login` و `/api/patients` مع MongoDB Atlas مباشرة.
