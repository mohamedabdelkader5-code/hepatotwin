# دليل ربط قاعدة بيانات HepatoTwin على MongoDB Atlas (Cloud)

هذا الدليل مجهز خصيصًا لعرض المشروع أمام الدكتور ولجنة المناقشة، لإثبات أن النظام متصل بقاعدة بيانات سحابية حقيقية (Cloud Database) منفصلة تمامًا عن الموقع.

---

## 1. المنصة السحابية المعتمدة
- **الموقع الخارجي:** [MongoDB Atlas Cloud](https://cloud.mongodb.com)
- **نوع السحابة:** Cloud Database as a Service (DBaaS)
- **اسم قاعدة البيانات:** `hepatotwin_prod`

---

## 2. بيانات الدخول المقترحة للـ Database
عند إنشاء الـ Database User في MongoDB Atlas، استخدم البيانات التالية:
- **Database Username:** `hepatotwin_admin`
- **Database Password:** `DoctorTarek2026!`
- **الصلاحية (Role):** `Read and write to any database`
- **Connection URI Format:**
  ```text
  mongodb+srv://hepatotwin_admin:DoctorTarek2026!@cluster0.abcde.mongodb.net/hepatotwin_prod?retryWrites=true&w=majority
  ```

---

## 3. هيكل الجداول والبيانات (Collections)
تم تجهيز ملفات البيانات الجاهزة داخل مجلد `mongodb_data/`:

1. **`doctors` (الأطباء):**
   - يحتوي على حساب الطبيب الاستشاري:
   - `name`: "Dr. Ahmed Tarek"
   - `email`: "ahmed.tarek@hepatotwin.com"
   - `password`: "doctor123"
   - `title`: "Consultant Hepatologist"
   - `clinic`: "Specialized Liver Clinic 4B"

2. **`patients` (المرضى):**
   - 5 مرضى حقيقيين بأكواد MRN وتاريخ التحاليل وتصنيف السكري ودرجة التليف:
   - محمود السيد (`MRN-88412`, T2D, MASLD F2)
   - سارة محمود (`MRN-91204`, None, MASLD F1)
   - خالد يوسف (`MRN-72109`, T2D, MASLD F3)
   - منى عبد الله (`MRN-60431`, T1D, AIH Active)
   - طارق حسني (`MRN-55198`, T2D, MASLD F2)

3. **`clinical_visits` (الزيارات السريرية والتحاليل):**
   - 9 زيارات سريرية مسجلة بتواريخها ونسب إنزيمات الكبد (ALT, AST, Bilirubin, Albumin, Platelets) ودرجة الخطر ومرحلة التليف F1-F4.

---

## 4. خطوات رفع البيانات في دقيقتين إلى MongoDB Atlas
1. ادخل على [MongoDB Atlas](https://cloud.mongodb.com) وسجّل حساب مجاني بـ Google.
2. أنشئ **M0 Free Cluster** (مجاني 100% مدى الحياة بدون فيزا).
3. من قائمة **Security -> Database Access**:
   - أضف مستخدم: `hepatotwin_admin` والباسورد: `DoctorTarek2026!`.
4. من قائمة **Security -> Network Access**:
   - اضغط **Add IP Address** واختر **Allow Access from Anywhere (0.0.0.0/0)**.
5. انسخ **Connection String** الخاص بك.
6. شغّل أمر الرفع التلقائي في سطر الأوامر:
   ```bash
   python upload_to_mongodb.py "mongodb+srv://hepatotwin_admin:DoctorTarek2026!@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority"
   ```
   سيقوم السكربت بإنشاء الـ Collections ورفع كل المرضى والزيارات تلقائيًا.

---

## 5. طريقة عرض الداتابيز للدكتور في المناقشة
1. افتح الموقع الرئيسي: `https://geadproject.vercel.app`
2. افتح نافذة جديدة وادخل على: [https://cloud.mongodb.com](https://cloud.mongodb.com)
3. اضغط على **Browse Collections** في MongoDB.
4. اعرض للدكتور جداول `doctors` و `patients` و `clinical_visits`.
5. غيّر قيمة تحليل (مثل ALT أو مرحلة التليف) في MongoDB واضغط **Update**، ليرى الدكتور أن البيانات مدارة عبر سحابة حقيقية وليس كود ثابت.
