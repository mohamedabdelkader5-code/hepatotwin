# بيانات وقاعدة بيانات المشروع الرسمية على MongoDB Atlas (Cloud)

تم ربط ورفع قاعدة بيانات مشروع التخرج **HepatoTwin** بالكامل على منصة **MongoDB Atlas السحابية الخارجية**.

---

## 1. بيانات الاتصال بقاعدة البيانات السحابية الحية (Live MongoDB Atlas)
* **رابط الموقع الخارجي المباشر:** [https://cloud.mongodb.com](https://cloud.mongodb.com)
* **اسم الـ Cluster:** `Cluster0`
* **اسم قاعدة البيانات (Database Name):** `hepatotwin_prod`
* **اسم المستخدم (Database User):** `mohamedkador549_db_user`
* **كلمة المرور (Database Password):** `uU7ksfJqkDyJIznf`
* **الـ Connection URI الكامل:**
  ```text
  mongodb+srv://mohamedkador549_db_user:uU7ksfJqkDyJIznf@cluster0.qukm3ui.mongodb.net/hepatotwin_prod?retryWrites=true&w=majority
  ```

---

## 2. الجداول المرفوعة على MongoDB (Collections)
تم رفع وإنشاء 3 Collections بالكامل على سحابة MongoDB:

### أ) `doctors` (سجلات الأطباء)
- `name`: "Dr. Ahmed Tarek"
- `email`: "ahmed.tarek@hepatotwin.com"
- `password`: "doctor123"
- `title`: "Consultant Hepatologist"
- `clinic`: "Specialized Liver Clinic 4B"

### ب) `patients` (سجلات المرضى)
يحتوي على المرضى الـ 5 بملفاتهم السريرية الكاملة:
1. **محمود السيد** (`MRN-88412`) — العمر: 54 — سكري نوع ثاني (T2D) — المرحلة: MASLD F2.
2. **سارة محمود** (`MRN-91204`) — العمر: 42 — بدون سكري — المرحلة: MASLD F1.
3. **خالد يوسف** (`MRN-72109`) — العمر: 62 — سكري نوع ثاني (T2D) — المرحلة: MASLD F3 (تليف متقدم).
4. **منى عبد الله** (`MRN-60431`) — العمر: 48 — سكري نوع أول (T1D) — المرحلة: AIH Active.
5. **طارق حسني** (`MRN-55198`) — العمر: 59 — سكري نوع ثاني (T2D) — المرحلة: MASLD F2.

### ج) `clinical_visits` (الزيارات السريرية والتحاليل)
- 9 زيارات سريرية مفصلة تشمل ALT, AST, Bilirubin, Albumin, Platelets، درجات تليف الكبد (F1 إلى F4)، ونسب الخطورة السريرية (Risk Percentage).

---

## 3. طريقة الدخول والعرض للدكتور في المناقشة
1. ادخل على حسابك في [MongoDB Atlas](https://cloud.mongodb.com).
2. في الصفحة الرئيسية، اضغط على زر **"Browse Collections"** بجوار `Cluster0`.
3. ستجد قاعدة بيانات اسمها **`hepatotwin_prod`** وتحتها المجموعات الثلاث:
   - `doctors`
   - `patients`
   - `clinical_visits`
4. يمكنك الضغط على أي مستند (Document) وعرضه للدكتور، أو الضغط على **Edit Document** (أيقونة القلم) وتغيير أي قيمة ليراها الدكتور لايف على السحابة!
