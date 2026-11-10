"use strict";
/* ============================================================
   HepatoTwin — Physician Console · data layer
   Bilingual console strings, condition definitions, research-
   backed nutrition/sleep templates, sources, seed patients,
   and the follow-up priority engine.
   ============================================================ */

const CUR = () => (document.documentElement.lang === "en") ? "en" : "ar";
const T9 = (v) => (v && typeof v === "object") ? (v[CUR()] || v.ar || v.en) : (v == null ? "" : v);
const L = (k) => (DOC_I18N[k] ? DOC_I18N[k][CUR()] : k);

/* ---------- console strings (AR / EN) ---------- */
const DOC_I18N = {
  /* topbar / role */
  "doc.back": {ar:"العودة للموقع", en:"Back to site"},
  "doc.role": {ar:"طبيب العيادة", en:"Clinic physician"},
  /* login */
  "doc.login.k": {ar:"وحدة تحكم الطبيب", en:"Physician console"},
  "doc.login.h": {ar:"متابعة المرضى، الأولويات، والخطط", en:"Patients, priorities & plans"},
  "doc.login.p": {ar:"سجّل الدخول لمتابعة مرضاك: حالة كل مريض، أولوية المتابعة المحسوبة، ملفه الكامل، وخططه الغذائية والنومية المبنية على إرشادات بحثية.", en:"Sign in to follow your patients: each condition, the computed follow-up priority, the full profile, and nutrition & sleep plans grounded in research guidelines."},
  "doc.tab.doc": {ar:"دخول الطبيب", en:"Physician sign-in"},
  "doc.tab.pat": {ar:"دخول المريض", en:"Patient sign-in"},
  "doc.user": {ar:"اسم المستخدم", en:"Username"},
  "doc.pass": {ar:"كلمة المرور", en:"Password"},
  "doc.signin": {ar:"دخول", en:"Sign in"},
  "doc.hint.doc": {ar:"بيانات اعتماد الطبيب: ahmed.tarek@hepatotwin.com / doctor123", en:"Physician Credentials: ahmed.tarek@hepatotwin.com / doctor123"},
  "doc.hint.pat": {ar:"بيانات اعتماد المريض: ht.mahmoud / patient123 (MRN-88412)", en:"Patient Credentials: ht.mahmoud / patient123 (MRN-88412)"},
  "doc.login.err": {ar:"بيانات غير صحيحة — راجع اسم المستخدم وكلمة المرور", en:"Invalid credentials — check the username and password"},
  "doc.demo.disc": {ar:"🟢 قاعدة البيانات السريرية النشطة: hepatotwin.db (عيادة الكبد التخصصية 4B)", en:"🟢 Active Clinical Database: hepatotwin.db (Specialized Liver Clinic 4B)"},
  /* sidebar */
  "doc.side.ov": {ar:"نظرة عامة", en:"Overview"},
  "doc.side.pl": {ar:"قائمة المرضى", en:"Patients"},
  "doc.side.tpl": {ar:"القوالب والمصادر", en:"Templates & sources"},
  "doc.side.add": {ar:"إضافة مريض جديد", en:"Add new patient"},
  "doc.side.reset": {ar:"مزامنة سجلات قاعدة البيانات", en:"Sync Database Records"},
  "doc.side.logout": {ar:"تسجيل الخروج", en:"Sign out"},
  /* overview */
  "doc.ov.k": {ar:"لوحة اليوم", en:"TODAY'S BOARD"},
  "doc.ov.h": {ar:"نظرة عامة", en:"Overview"},
  "doc.ov.sub": {ar:"صورة سريعة لسجل المرضى: من يحتاجك اليوم، ومن موعده يقترب.", en:"A quick read of the roster: who needs you today, and whose visit is approaching."},
  "doc.st.total": {ar:"إجمالي المرضى", en:"Total patients"},
  "doc.st.crit": {ar:"أولوية حرجة", en:"Critical priority"},
  "doc.st.soon": {ar:"مواعيد خلال 7 أيام", en:"Visits within 7 days"},
  "doc.st.late": {ar:"متأخرون عن المتابعة", en:"Overdue follow-ups"},
  "doc.ov.top": {ar:"أعلى الأولويات الآن", en:"TOP PRIORITIES"},
  "doc.ov.up": {ar:"أقرب المواعيد القادمة", en:"UPCOMING VISITS"},
  "doc.ov.all": {ar:"عرض قائمة المرضى كاملة", en:"Open the full patient list"},
  /* patients list */
  "doc.pl.k": {ar:"سجل المتابعة", en:"FOLLOW-UP ROSTER"},
  "doc.pl.h": {ar:"قائمة المرضى", en:"Patients"},
  "doc.pl.sub": {ar:"يرتّب النظام المرضى تلقائيًا حسب خطورة الحالة — ويمكنك دائمًا تعديل الترتيب بيدك.", en:"The system auto-ranks patients by condition severity — you can always reorder manually."},
  "doc.search": {ar:"بحث", en:"Search"},
  "doc.search.ph": {ar:"اسم، هاتف، أو اسم مستخدم…", en:"Name, phone, or username…"},
  "doc.f.cond": {ar:"نوع الحالة", en:"Condition"},
  "doc.f.prio": {ar:"الأولوية", en:"Priority"},
  "doc.f.fu": {ar:"المتابعة", en:"Follow-up"},
  "doc.f.plan": {ar:"الخطة", en:"Plan"},
  "doc.f.all": {ar:"الكل", en:"All"},
  "doc.f.late": {ar:"متأخر", en:"Overdue"},
  "doc.f.soon": {ar:"خلال 7 أيام", en:"Within 7 days"},
  "doc.f.noplan": {ar:"بدون خطة", en:"No plan"},
  "doc.f.hasplan": {ar:"بخطة", en:"Has plan"},
  "doc.f.reset": {ar:"مسح الفلاتر", en:"Clear filters"},
  "doc.count": {ar:"{n} مريض", en:"{n} patients"},
  "doc.order.auto": {ar:"ترتيب تلقائي", en:"Auto order"},
  "doc.order.manual": {ar:"ترتيب يدوي", en:"Manual order"},
  "doc.order.hint.auto": {ar:"اضغط للتحويل إلى ترتيب يدوي", en:"Click to switch to manual order"},
  "doc.order.hint.manual": {ar:"اضغط للعودة إلى الترتيب التلقائي حسب الحالة", en:"Click to return to condition-based auto order"},
  "doc.open": {ar:"الملف", en:"File"},
  "doc.a11y.up": {ar:"أعلى", en:"Move up"},
  "doc.a11y.down": {ar:"أسفل", en:"Move down"},
  "doc.empty": {ar:"لا نتائج مطابقة — جرّب مسح الفلاتر.", en:"No matches — try clearing the filters."},
  /* conditions */
  "cond.cirrhosis": {ar:"تشمع كبدي", en:"Cirrhosis"},
  "cond.masld": {ar:"كبد دهني MASLD", en:"MASLD (fatty liver)"},
  "cond.hcv": {ar:"فيروس سي", en:"Hepatitis C"},
  "cond.hbv": {ar:"فيروس ب", en:"Hepatitis B"},
  "cond.hcc": {ar:"ورم كبدي HCC", en:"Hepatocellular carcinoma"},
  "cond.aih": {ar:"التهاب كبدي مناعي", en:"Autoimmune hepatitis"},
  /* stages */
  "stg.cirrhosis.A": {ar:"Child-Pugh A — مُعاوَض", en:"Child-Pugh A — compensated"},
  "stg.cirrhosis.B": {ar:"Child-Pugh B — متوسط", en:"Child-Pugh B — intermediate"},
  "stg.cirrhosis.C": {ar:"Child-Pugh C — متقدم", en:"Child-Pugh C — decompensated"},
  "stg.masld.F0": {ar:"F0 — لا تراكم دهني", en:"F0 — no steatosis"},
  "stg.masld.F1": {ar:"F1 — دهني بسيط", en:"F1 — mild steatosis"},
  "stg.masld.F2": {ar:"F2 — دهني متوسط", en:"F2 — moderate steatosis"},
  "stg.masld.F3": {ar:"F3 — دهني + تليف متقدم", en:"F3 — steatosis + advanced fibrosis"},
  "stg.hcv.chronic": {ar:"مزمن — تحت متابعة", en:"Chronic — monitored"},
  "stg.hcv.svr": {ar:"بعد الاستجابة للعلاج (SVR)", en:"Post-treatment (SVR)"},
  "stg.hbv.chronic": {ar:"مزمن — تحت متابعة", en:"Chronic — monitored"},
  "stg.hcc.active": {ar:"تحت علاج نشط", en:"Under active treatment"},
  "stg.hcc.surv": {ar:"بعد استئصال — مراقبة", en:"Post-resection surveillance"},
  "stg.aih.active": {ar:"نشط — تحت علاج", en:"Active — on treatment"},
  "stg.aih.stable": {ar:"مستقر على العلاج", en:"Stable on therapy"},
  /* priority categories */
  "prio.crit": {ar:"حرجة", en:"Critical"},
  "prio.high": {ar:"عالية", en:"High"},
  "prio.mid": {ar:"متوسطة", en:"Moderate"},
  "prio.low": {ar:"روتينية", en:"Routine"},
  /* follow-up */
  "fu.late": {ar:"متأخر {n} يوم", en:"{n}d overdue"},
  "fu.today": {ar:"اليوم", en:"Today"},
  "fu.soon": {ar:"خلال {n} يوم", en:"in {n}d"},
  "fu.far": {ar:"بعد {n} يوم", en:"in {n}d"},
  /* plan indicators */
  "plan.nut": {ar:"غذائية", en:"Nutrition"},
  "plan.sleep": {ar:"نومية", en:"Sleep"},
  /* priority why */
  "why.base": {ar:"خطورة التشخيص والمرحلة", en:"Diagnosis & stage severity"},
  "why.meld": {ar:"درجة MELD", en:"MELD score"},
  "why.late": {ar:"متأخر عن موعد المتابعة", en:"Overdue follow-up visit"},
  "why.soon": {ar:"موعد قريب (خلال أسبوع)", en:"Visit due within a week"},
  /* flags */
  "fl.ascites": {ar:"استسقاء", en:"Ascites"},
  "fl.he": {ar:"اعتلال دماغي كبدي", en:"Hepatic encephalopathy"},
  "fl.varices": {ar:"دوالي مريئية", en:"Esophageal varices"},
  "fl.hosp": {ar:"دخول مستشفى حديث", en:"Recent hospitalization"},
  "fl.dm": {ar:"سكري نوع ثانٍ", en:"Type 2 diabetes"},
  /* critical labs */
  "why.lab.bili": {ar:"بيليروبين أعلى من 3", en:"Bilirubin above 3"},
  "why.lab.alb": {ar:"ألبيومين أقل من 2.8", en:"Albumin below 2.8"},
  "why.lab.inr": {ar:"INR أعلى من 1.7", en:"INR above 1.7"},
  "why.lab.plt": {ar:"صفائح أقل من 50", en:"Platelets below 50"},
  "why.lab.na": {ar:"صوديوم أقل من 135", en:"Sodium below 135"},
  /* profile drawer */
  "doc.pr.tab.file": {ar:"البيانات والحالة", en:"Data & condition"},
  "doc.pr.tab.plan": {ar:"الخطة الغذائية والنومية", en:"Nutrition & sleep plan"},
  "doc.pr.tab.studies": {ar:"الدراسات والأرشيف", en:"Studies & archive"},
  "doc.pr.tab.acc": {ar:"حساب المريض", en:"Patient account"},
  "doc.pr.prio": {ar:"أولوية المتابعة:", en:"Follow-up priority:"},
  "doc.pr.why": {ar:"لماذا هذه الأولوية؟", en:"Why this priority?"},
  "doc.pr.save": {ar:"حفظ التعديلات", en:"Save changes"},
  "doc.pr.viewer": {ar:"عارض الأشعة", en:"Imaging viewer"},
  "t.saved": {ar:"تم حفظ التعديلات", en:"Changes saved"},
  /* fields */
  "f.name": {ar:"الاسم", en:"Full name"},
  "f.age": {ar:"العمر", en:"Age"},
  "f.sex": {ar:"النوع", en:"Sex"},
  "f.m": {ar:"ذكر", en:"Male"},
  "f.f": {ar:"أنثى", en:"Female"},
  "f.phone": {ar:"الهاتف", en:"Phone"},
  "f.notes": {ar:"ملاحظات الطبيب", en:"Physician notes"},
  "f.cond": {ar:"التشخيص", en:"Diagnosis"},
  "f.stage": {ar:"المرحلة", en:"Stage"},
  "f.meld": {ar:"درجة MELD (اتركها فارغة إن لم تُحسب)", en:"MELD score (leave empty if not computed)"},
  "f.flags": {ar:"علامات الخطورة", en:"Risk flags"},
  "f.labs": {ar:"آخر التحاليل", en:"Latest labs"},
  "f.lastv": {ar:"آخر زيارة", en:"Last visit"},
  "f.nextv": {ar:"الموعد القادم", en:"Next visit"},
  "sec.personal": {ar:"PERSONAL · البيانات الأساسية", en:"PERSONAL · BASIC DATA"},
  "sec.clinical": {ar:"CLINICAL · الملف الطبي", en:"CLINICAL · MEDICAL FILE"},
  "sec.visits": {ar:"VISITS · المتابعة", en:"VISITS · FOLLOW-UP"},
  /* labs */
  "lab.alt": {ar:"ALT", en:"ALT"}, "lab.ast": {ar:"AST", en:"AST"},
  "lab.alb": {ar:"الألبيومين", en:"Albumin"}, "lab.bili": {ar:"البيليروبين", en:"Bilirubin"},
  "lab.plt": {ar:"الصفائح", en:"Platelets"}, "lab.inr": {ar:"INR", en:"INR"},
  "lab.na": {ar:"الصوديوم", en:"Sodium"},
  "lab.alt.u": {ar:"U/L", en:"U/L"}, "lab.ast.u": {ar:"U/L", en:"U/L"},
  "lab.alb.u": {ar:"g/dL", en:"g/dL"}, "lab.bili.u": {ar:"mg/dL", en:"mg/dL"},
  "lab.plt.u": {ar:"10⁹/L", en:"10⁹/L"}, "lab.inr.u": {ar:"ratio", en:"ratio"},
  "lab.na.u": {ar:"mmol/L", en:"mmol/L"},
  /* plan tab */
  "plan.tpl": {ar:"قالب مبني على الأبحاث", en:"Research-based template"},
  "plan.apply": {ar:"تطبيق", en:"Apply"},
  "plan.applied": {ar:"طُبِّق القالب — عدّل ما تشاء ثم احفظ", en:"Template applied — edit freely, then save"},
  "plan.none.h": {ar:"لا خطة مخصصة بعد", en:"No plan assigned yet"},
  "plan.none.p": {ar:"طبّق قالبًا مبنيًا على الإرشادات البحثية، ثم خصّصه لهذا المريض.", en:"Apply a guideline-based template, then tailor it to this patient."},
  "plan.nut.h": {ar:"NUTRITION · الخطة الغذائية", en:"NUTRITION PLAN"},
  "plan.target": {ar:"الهدف", en:"Goal"},
  "plan.protein": {ar:"البروتين", en:"Protein"},
  "plan.meals": {ar:"نمط الوجبات", en:"Meal pattern"},
  "plan.restrict": {ar:"تقييدات", en:"Restrictions"},
  "plan.enc": {ar:"يُنصح به", en:"Encouraged"},
  "plan.avoid": {ar:"يُمنع", en:"Avoid"},
  "plan.note": {ar:"ملاحظات إضافية", en:"Extra notes"},
  "plan.sleep.h": {ar:"SLEEP · الخطة النومية", en:"SLEEP PLAN"},
  "slp.hours": {ar:"مدة النوم", en:"Duration"},
  "slp.bed": {ar:"موعد النوم", en:"Bedtime"},
  "slp.wake": {ar:"الاستيقاظ", en:"Wake-up"},
  "slp.nap": {ar:"القيلولة", en:"Napping"},
  "slp.rules": {ar:"قواعد النوم", en:"Sleep rules"},
  "plan.src": {ar:"المصداقية البحثية: القوالب مبنية على إرشادات EASL للتغذية في أمراض الكبد المزمنة وأدبيات التغذية الكبدية الحديثة — والتخصيص النهائي لكل مريض قرار الطبيب وحده.", en:"Research basis: templates are built on the EASL nutrition guidelines for chronic liver disease and recent hepatology-nutrition literature — final tailoring per patient is the physician's decision alone."},
  /* account tab */
  "acc.user": {ar:"اسم المستخدم", en:"Username"},
  "acc.pass": {ar:"كلمة المرور", en:"Password"},
  "acc.regen": {ar:"توليد جديد", en:"Regenerate"},
  "acc.copy": {ar:"نسخ", en:"Copy"},
  "acc.copied": {ar:"تم النسخ", en:"Copied"},
  "acc.regen.t": {ar:"كلمة مرور جديدة", en:"New password"},
  "acc.active": {ar:"الحساب مفعّل", en:"Account active"},
  "acc.note": {ar:"أنشأ النظام هذا الحساب جاهزًا لتسليمه للمريض — عدّل البيانات كما تريد قبل التسليم.", en:"The system generated this account ready to hand over — edit any of it before delivery."},
  "acc.exists": {ar:"اسم المستخدم مستخدم بالفعل لمريض آخر", en:"This username is already used by another patient"},
  "acc.created": {ar:"أُنشئ الحساب:", en:"Account created:"},
  /* new patient modal */
  "new.k": {ar:"HT · NEW PATIENT", en:"HT · NEW PATIENT"},
  "new.h": {ar:"إضافة مريض بحساب جاهز", en:"Add a patient with a ready account"},
  "new.p": {ar:"يجهّز النظام اسم مستخدم وكلمة مرور تلقائيًا — راجعهما أو عدّلهما، ثم أنشئ الملف.", en:"The system prepares a username & password automatically — review or edit them, then create the file."},
  "new.create": {ar:"إنشاء الملف والحساب", en:"Create file & account"},
  "new.cancel": {ar:"إلغاء", en:"Cancel"},
  "new.created": {ar:"أُنشئ حساب المريض:", en:"Patient account created:"},
  "new.gen": {ar:"تغيير", en:"Change"},
  "new.err.name": {ar:"الاسم مطلوب", en:"Name is required"},
  /* templates view */
  "tpl.k": {ar:"RESEARCH BASE", en:"RESEARCH BASE"},
  "tpl.h": {ar:"على أي أساس يكتب النظام الخطط؟", en:"What the plans are built on"},
  "tpl.sub": {ar:"هذه القوالب هي نقطة البداية التي يقرأها النظام عند كتابة خطة لمريض — والطبيب يعدّلها لكل حالة. يليها أساس كل رقم مكتوب في القوالب.", en:"These templates are the system's starting point when writing a patient plan — the physician tailors them per case. The basis behind every number follows."},
  "tpl.nut.h": {ar:"NUTRITION · قوالب التغذية", en:"NUTRITION TEMPLATES"},
  "tpl.sleep.h": {ar:"SLEEP · قالب النوم", en:"SLEEP TEMPLATE"},
  "tpl.src.h": {ar:"SOURCES · المصادر", en:"SOURCES"},
  "tpl.sleep.name": {ar:"نوم مريض الكبد — إعادة ضبط الساعة الحيوية", en:"Liver patient sleep — circadian resynchronization"},
  /* studies & dual-file archive */
  "std.k": {ar:"IMAGING ARCHIVE · DUAL FILE", en:"IMAGING ARCHIVE · DUAL FILE"},
  "std.explain": {ar:"لكل مريض ملفان: الملف العام يراه المريض في بوابته، والملف الخاص بك وحدك. أنت تقرر أين تُؤرشف كل دراسة إعادة بناء — ويمكنك نقلها بين الملفين في أي وقت.", en:"Every patient has two files: the general file the patient sees in their portal, and the private file that is yours alone. You decide where each reconstruction is archived — and can move it between the two anytime."},
  "std.h.shared": {ar:"الملف العام — يراه المريض", en:"General file — patient sees it"},
  "std.h.private": {ar:"الملف الخاص — لك وحدك", en:"Private file — yours alone"},
  "std.sub.shared": {ar:"يُعرض في بوابة المريض فور الأرشفة", en:"Shown in the patient portal once archived"},
  "std.sub.private": {ar:"لا يظهر للمريض مطلقًا", en:"Never shown to the patient"},
  "std.open": {ar:"افتح عارض الأشعة لهذا المريض", en:"Open the imaging viewer for this patient"},
  "std.open.sub": {ar:"إعادة بناء 3D جديدة من ورقة الأشعة — ثم اختر مكان أرشفتها عند الاكتمال", en:"A fresh 3D reconstruction from the film — then choose where to archive it on completion"},
  "std.finding": {ar:"النتيجة", en:"Finding"},
  "std.kind.recon": {ar:"إعادة بناء 3D", en:"3D reconstruction"},
  "std.move.shared": {ar:"نقل إلى الملف العام", en:"Move to general file"},
  "std.move.private": {ar:"نقل إلى الملف الخاص", en:"Move to private file"},
  "std.del": {ar:"حذف", en:"Delete"},
  "std.empty": {ar:"لا دراسات مؤرشفة في هذا الملف بعد", en:"No studies archived in this file yet"},
  "std.empty.all": {ar:"لا دراسات بعد — افتح عارض الأشعة وأنجز أول إعادة بناء 3D لهذا المريض", en:"No studies yet — open the imaging viewer and run this patient's first 3D reconstruction"},
  "std.t.moved.shared": {ar:"نُقلت الدراسة إلى الملف العام", en:"Study moved to the general file"},
  "std.t.moved.private": {ar:"نُقلت الدراسة إلى الملف الخاص", en:"Study moved to the private file"},
  "std.t.del": {ar:"حُذفت الدراسة من الأرشيف", en:"Study deleted from the archive"},
  "std.private.badge": {ar:"خاص", en:"Private"},
  "std.shared.badge": {ar:"عام", en:"General"},
  /* portal */
  "pt.hello": {ar:"أهلًا {n}", en:"Hello {n}"},
  "pt.k": {ar:"PATIENT PORTAL", en:"PATIENT PORTAL"},
  "pt.cond": {ar:"حالتك باختصار", en:"Your condition at a glance"},
  "pt.next": {ar:"موعدك القادم", en:"Your next visit"},
  "pt.studies": {ar:"دراساتك المؤرشفة", en:"Your archived studies"},
  "pt.studies.none": {ar:"لم يؤرشف طبيبك دراسات في ملفك العام بعد.", en:"Your physician hasn't archived studies to your general file yet."},
  "pt.studies.note": {ar:"ما يضعه طبيبك في ملفك العام يظهر لك هنا — وما يحتفظ به في ملفه الخاص لا يظهر لك.", en:"Whatever your physician places in your general file appears here — what they keep in their private file does not."},
  "pt.nut": {ar:"خطتك الغذائية", en:"Your nutrition plan"},
  "pt.sleep": {ar:"خطتك النومية", en:"Your sleep plan"},
  "pt.notes": {ar:"ملاحظة طبيبك", en:"Your physician's note"},
  "pt.plan.none": {ar:"لم يخصص طبيبك خطة بعد — ستظهر هنا فور اعتمادها.", en:"Your physician hasn't assigned a plan yet — it will appear here as soon as it is approved."},
  "pt.dis": {ar:"بوابة عرض — تعرض الخطة كما خصّصها طبيبك حرفيًا. للاستفسار تواصل مع عيادتك.", en:"Demo portal — shows the plan exactly as your physician tailored it. Contact your clinic with any question."},
  "pt.logout": {ar:"خروج", en:"Sign out"},
  "pt.note.none": {ar:"لا ملاحظات حالية", en:"No current notes"},
  "pt.since": {ar:"آخر تحديث للملف:", en:"File last updated:"},
  /* toasts */
  "t.reset": {ar:"تمت استعادة البيانات التجريبية", en:"Sample data restored"},
  "t.pwd": {ar:"تم توليد كلمة مرور جديدة", en:"A new password was generated"},
  "t.order.auto": {ar:"عاد الترتيب إلى التلقائي حسب الحالة", en:"Order restored to condition-based auto ranking"}
};

/* ---------- conditions ---------- */
const CONDITIONS = {
  cirrhosis: {i18n:"cond.cirrhosis", stages:["A","B","C"], stageI18n:"stg.cirrhosis."},
  masld:     {i18n:"cond.masld",     stages:["F0","F1","F2","F3"], stageI18n:"stg.masld."},
  hcv:       {i18n:"cond.hcv",       stages:["chronic","svr"], stageI18n:"stg.hcv."},
  hbv:       {i18n:"cond.hbv",       stages:["chronic"], stageI18n:"stg.hbv."},
  hcc:       {i18n:"cond.hcc",       stages:["active","surv"], stageI18n:"stg.hcc."},
  aih:       {i18n:"cond.aih",       stages:["active","stable"], stageI18n:"stg.aih."}
};
const BASE = {
  cirrhosis:{A:14,B:30,C:46},
  masld:{F0:4,F1:6,F2:10,F3:18},
  hcv:{chronic:8,svr:3},
  hbv:{chronic:8},
  hcc:{active:44,surv:26},
  aih:{active:14,stable:9}
};
const FLAGS = [
  {id:"ascites", pts:12},
  {id:"he",      pts:14},
  {id:"varices", pts:10},
  {id:"hosp",    pts:10},
  {id:"dm",      pts:4}
];
const LABS = [
  {id:"alt", min:0, max:500}, {id:"ast", min:0, max:500},
  {id:"alb", min:0, max:6},   {id:"bili", min:0, max:30},
  {id:"plt", min:0, max:600}, {id:"inr", min:0, max:6},
  {id:"na", min:100, max:160}
];
const LAB_CRITS = [
  {id:"bili", test:(x)=>x > 3.0,  pts:4, why:"why.lab.bili"},
  {id:"alb",  test:(x)=>x < 2.8,  pts:4, why:"why.lab.alb"},
  {id:"inr",  test:(x)=>x > 1.7,  pts:4, why:"why.lab.inr"},
  {id:"plt",  test:(x)=>x < 50,   pts:4, why:"why.lab.plt"},
  {id:"na",   test:(x)=>x < 135,  pts:4, why:"why.lab.na"}
];

/* ---------- research-backed nutrition templates ----------
   Sources: EASL CPG nutrition in chronic liver disease (Montagnese
   et al. 2020) · ACG 2025 liver-disease nutrition · EASL-EASD-EASO
   MASLD guidance · Ruiz-Margáin et al. 2021 (HCC) · JGH 2025 review. */
const NUTRITION_TEMPLATES = {
  cirrhosis: {
    target:   {ar:"30–35 سعرة/كجم/يوم للحفاظ على الوزن", en:"30–35 kcal/kg/day to maintain weight"},
    protein:  {ar:"1.2–1.5 جم/كجم/يوم — لا يُخفَّض البروتين حتى مع الاعتلال الدماغي", en:"1.2–1.5 g/kg/day — protein is never restricted, even with encephalopathy"},
    meals:    {ar:"4–6 وجبات صغيرة + وجبة ليلية متأخرة (الأهم: تمنع هدم العضلات ليلًا)", en:"4–6 small meals + a late-evening snack (the key one: prevents overnight muscle breakdown)"},
    restrict: {ar:"صوديوم أقل من 2 جم يوميًا مع الاستسقاء/الوذمة", en:"Sodium under 2 g/day with ascites/edema"},
    encourage:{ar:"خضار وفواكه، بروتين نباتي وألبان، قهوة 2–3 فناجين يوميًا", en:"Vegetables & fruit, plant/dairy protein, coffee 2–3 cups daily"},
    avoid:    {ar:"الكحول نهائيًا · المحار والبحار نيئة · المخللات والأملاح المضافة", en:"Alcohol entirely · raw shellfish · pickles and added salt"},
    note:     {ar:"", en:""}
  },
  masld: {
    target:   {ar:"خفض 7–10% من وزن الجسم — بمعدل آمن 0.5–1 كجم أسبوعيًا", en:"Lose 7–10% of body weight — at a safe 0.5–1 kg per week"},
    protein:  {ar:"بروتين كافٍ في كل وجبة للحفاظ على الكتلة العضلية أثناء النزول", en:"Enough protein at every meal to preserve muscle while losing weight"},
    meals:    {ar:"3 وجبات متوازنة + سناكس غنية بالألياف (25–38 جم ألياف يوميًا)", en:"3 balanced meals + fiber-rich snacks (25–38 g fiber daily)"},
    restrict: {ar:"السكر المضاف والمشروبات المحلاة والدقيق الأبيض — تُخفَض بجدية", en:"Added sugar, sweetened drinks and refined flour — cut seriously"},
    encourage:{ar:"نمط متوسطي: زيت زيتون، أسماك، بقوليات، حبوب كاملة، مكسرات، قهوة", en:"Mediterranean pattern: olive oil, fish, legumes, whole grains, nuts, coffee"},
    avoid:    {ar:"المقليات والدهون المشبعة · الحلويات والعصائر المحلاة · الوجبات السريعة", en:"Fried & saturated fats · desserts and sweetened juices · fast food"},
    note:     {ar:"مع الخطة: مشي 150 دقيقة أسبوعيًا + تمارين مقاومة مرتين", en:"Alongside the plan: 150 min/week walking + resistance training twice weekly"}
  },
  hcv: {
    target:   {ar:"وزن صحي ثابت — لا نزول سريع ولا زيادة", en:"A stable healthy weight — no crash loss, no gain"},
    protein:  {ar:"بروتين اعتيادي موزع على الوجبات", en:"Regular protein spread across meals"},
    meals:    {ar:"3 وجبات منتظمة + سناكس خفيفة", en:"3 regular meals + light snacks"},
    restrict: {ar:"الحديد الزائد دون نقص مؤكد — لا مكملات حديد ذاتية", en:"Excess iron without confirmed deficiency — no self-prescribed iron supplements"},
    encourage:{ar:"خضار وفواكه · حبوب كاملة · قهوة", en:"Vegetables & fruit · whole grains · coffee"},
    avoid:    {ar:"الكحول نهائيًا · الأعشاب والكبديات دون علم الطبيب", en:"Alcohol entirely · herbal/liver products the physician doesn't know about"},
    note:     {ar:"بعد الاستجابة للعلاج (SVR) يستمر الغذاء الصحي مع متابعة دورية", en:"After SVR, healthy eating continues alongside periodic monitoring"}
  },
  hbv: {
    target:   {ar:"وزن صحي ثابت وحفاظ على الكتلة العضلية", en:"Stable healthy weight and lean-mass preservation"},
    protein:  {ar:"بروتين اعتيادي كافٍ يوميًا", en:"Regular adequate daily protein"},
    meals:    {ar:"3 وجبات منتظمة متوازنة", en:"3 regular balanced meals"},
    restrict: {ar:"الدهون المشبعة المفرطة والسكريات المضافة", en:"Excess saturated fat and added sugars"},
    encourage:{ar:"خضار وفواكه · حبوب كاملة · أسماك · قهوة", en:"Vegetables & fruit · whole grains · fish · coffee"},
    avoid:    {ar:"الكحول نهائيًا · الأعشاب غير الموثقة", en:"Alcohol entirely · undocumented herbal products"},
    note:     {ar:"", en:""}
  },
  hcc: {
    target:   {ar:"حفاظ على الوزن والكتلة العضلية أثناء العلاج — الطاقة كافية لا مقيِّدة", en:"Preserve weight and muscle during treatment — energy adequate, never restrictive"},
    protein:  {ar:"1.3–1.5 جم/كجم/يوم — أوميغا-3 من الأسماك بانتظام", en:"1.3–1.5 g/kg/day — omega-3 from fish regularly"},
    meals:    {ar:"5–6 وجبات صغيرة كل ~3 ساعات — تكسر فقدان الشهية والشبع المبكر", en:"5–6 small meals about every 3 hours — counters appetite loss and early satiety"},
    restrict: {ar:"لا تقييدات قاسية — السؤال كل أسبوع: هل حافظ المريض على وزنه؟", en:"No harsh restrictions — the weekly question: is weight holding?"},
    encourage:{ar:"أغذية كثيفة الطاقة: مكسرات، زبدة فول سوداني، حبوب كاملة، زيت زيتون", en:"Energy-dense foods: nuts, peanut butter, whole grains, olive oil"},
    avoid:    {ar:"الكحول نهائيًا · الأغذية النيئة غير الآمنة أثناء العلاج", en:"Alcohol entirely · unsafe raw foods during treatment"},
    note:     {ar:"عند نقص الشهية: مكملات غذائية فموية بمعرفة الطبيب", en:"With appetite loss: oral nutritional supplements known to the physician"}
  },
  aih: {
    target:   {ar:"وزن صحي مستقر أثناء العلاج المثبط للمناعة", en:"Stable healthy weight while on immunosuppressive therapy"},
    protein:  {ar:"بروتين كافٍ اعتيادي موزع على الوجبات", en:"Adequate regular protein spread across meals"},
    meals:    {ar:"3 وجبات منتظمة + سناكس صحية", en:"3 regular meals + healthy snacks"},
    restrict: {ar:"مع الكورتيزون: مراقبة السكر والملح والوزن", en:"With corticosteroids: watch sugar, salt and weight"},
    encourage:{ar:"كالسيوم وفيتامين D · خضار وفواكه · حبوب كاملة", en:"Calcium & vitamin D · vegetables & fruit · whole grains"},
    avoid:    {ar:"الكحول نهائيًا · مكملات بلا توجيه طبي", en:"Alcohol entirely · supplements without medical direction"},
    note:     {ar:"", en:""}
  }
};

/* ---------- sleep template ----------
   Cirrhosis: poor nighttime sleep 47–69%, excessive daytime
   sleepiness 18.5–38% (Kumar 2020) — plan aims to resynchronize
   the circadian clock (Montagnese et al.), not sedation. */
const SLEEP_TEMPLATE = {
  hours: {ar:"7–9 ساعات", en:"7–9 hours"},
  bed:   "23:00",
  wake:  "07:00",
  nap:   {ar:"قيلولة ≤ 30–45 دقيقة، قبل الساعة 3 عصرًا — لا نوم متأخر بعد الظهر", en:"Nap ≤ 30–45 minutes, before 3 PM — no late-afternoon sleep"},
  rules: {ar:"ضوء نهاري صباحي 20–30 دقيقة · لا كافيين بعد الثانية ظهرًا · لا شاشات قبل النوم بساعة · غرفة مظلمة باردة · آخر وجبة قبل النوم بساعتين على الأقل · مدرات البول صباحًا فقط", en:"Morning daylight 20–30 minutes · no caffeine after 2 PM · no screens an hour before bed · dark cool room · last meal at least 2 hours before bed · diuretics in the morning only"}
};
const CONDITION_SLEEP_NOTES = {
  cirrhosis: {ar:"اضطراب النوم وقلب نمطه شائعان في التشمع (47–69% من المرضى) — هدف الخطة إعادة مزامنة الساعة الحيوية، لا مجرد مهدئ.", en:"Sleep disturbance and inversion are common in cirrhosis (47–69% of patients) — the plan resynchronizes the circadian clock rather than just sedating."},
  masld: {ar:"قلة النوم وانقطاعه يرتبطان بتدهور الكبد الدهني — النوم المنتظم جزء من العلاج مثل الحمية نفسها، ويُنصح بفحص انقطاع النفس النومي عند الشخير.", en:"Short and fragmented sleep tracks with worse MASLD — a regular schedule is part of the therapy itself; screening for sleep apnea is advised with snoring."},
  hcc: {ar:"أثناء العلاج: نوم ليلي ثابت بقدر المستطاع، وضبط القيلولات حتى لا تقلب الليل — مع العلاج الكيميائي/الانصمام قد يزداد الإنهاك.", en:"During treatment: keep nights steady and cap naps so day/night don't flip — fatigue may increase with chemoembolization."},
  hcv: {ar:"نمط نوم منتظم يحسن الإنهاك المزمن المرافق للالتهاب الكبدي.", en:"A regular sleep schedule eases the chronic fatigue that accompanies hepatitis."},
  hbv: {ar:"نمط نوم منتظم لدعم التعافي والإنهاك.", en:"A regular schedule to support recovery and fatigue."},
  aih: {ar:"أدوية المناعة قد تربك النوم — الالتزام بالمواعيد الثابتة يخفف ذلك.", en:"Immunosuppressants can unsettle sleep — fixed times reduce the effect."}
};

function buildPlan(cond){
  return {
    template: cond,
    nutrition: JSON.parse(JSON.stringify(NUTRITION_TEMPLATES[cond] || NUTRITION_TEMPLATES.hcv)),
    sleep: Object.assign(JSON.parse(JSON.stringify(SLEEP_TEMPLATE)),
      CONDITION_SLEEP_NOTES[cond] ? {note: CONDITION_SLEEP_NOTES[cond]} : {note: {ar:"", en:""}})
  };
}

/* ---------- sources shown in the templates view ---------- */
const SOURCES = [
  {t:{ar:"إرشادات EASL العملية للتغذية في أمراض الكبد المزمنة", en:"EASL Clinical Practice Guidelines on nutrition in chronic liver disease"},
   d:{ar:"أساس أرقام التشمع: 30–35 سعرة/كجم وبروتين 1.2–1.5 جم/كجم والوجبة الليلية المتأخرة — ومنع تقييد البروتين حتى مع الاعتلال الدماغي.", en:"The cirrhosis numbers: 30–35 kcal/kg, protein 1.2–1.5 g/kg and the late-evening snack — and no protein restriction even with encephalopathy."},
   m:"Montagnese S, Merli M, et al. · J Hepatol"},
  {t:{ar:"ACG 2025 — سوء التغذية وتوصيات التغذية في أمراض الكبد", en:"ACG 2025 — Malnutrition and nutritional recommendations in liver disease"},
   d:{ar:"تأكيد الوجبة الليلية المتأخرة لتحسين كتلة الجسم والعضل، ومراجعة دور تقييد الصوديوم مع المدرات.", en:"Confirms the late-evening snack improves body & lean mass, and reviews sodium restriction alongside diuretics."},
   m:"American College of Gastroenterology, 2025"},
  {t:{ar:"إرشادات EASL–EASD–EASO ل MASLD", en:"EASL–EASD–EASO MASLD guidelines"},
   d:{ar:"أساس قالب الكبد الدهني: نمط متوسطي، نزول 5% يقلل دهون الكبد و7–10% يحسن الالتهاب والتليف، وألياف 25–38 جم يوميًا.", en:"The MASLD basis: Mediterranean pattern; 5% loss cuts liver fat, 7–10% improves inflammation and fibrosis; fiber 25–38 g/day."},
   m:"EASL · EASD · EASO joint guidance"},
  {t:{ar:"العلاج التغذوي في ورم الكبد HCC", en:"Nutritional therapy in hepatocellular carcinoma"},
   d:{ar:"أساس قالب HCC: وجبات صغيرة متكررة (5–6 كل ~3 ساعات) وبروتين 1.3–1.5 جم/كجم وأوميغا-3 لمواجهة فقدان الشهية والهزال.", en:"The HCC basis: 5–6 small meals (~every 3 h), protein 1.3–1.5 g/kg and omega-3 against appetite loss and wasting."},
   m:"Ruiz-Margáin A, et al. · Nutrients 2021 · PMC8529929"},
  {t:{ar:"التغذية في HCC — مراجعة الفيزيولوجيا المرضية", en:"Nutrition in HCC — pathophysiological review"},
   d:{ar:"دعم إضافي: إعطاء أولوية للأغذية كثيفة الطاقة وأحماض أوميغا-3 مع الوجبات المتكررة.", en:"Further support: prioritize energy-dense foods and omega-3 with frequent meals."},
   m:"J Gastroenterol Hepatol, 2025 · jgh.70186"},
  {t:{ar:"اضطرابات الاستيقاظ والنوم في مرضى التشمع", en:"Sleep-wake abnormalities in patients with cirrhosis"},
   d:{ar:"أساس قالب النوم: اضطراب النوم الليلي عند 47–69% من مرضى التشمع ونعاس نهاري عند 18.5–38% — الخطة تعيد مزامنة الساعة الحيوية (ضوء صباحي، قيلولة مضبوطة، لا كافيين عصرًا).", en:"The sleep basis: poor nighttime sleep in 47–69% of cirrhosis patients and daytime sleepiness in 18.5–38% — the plan resynchronizes the clock (morning light, capped naps, no afternoon caffeine)."},
   m:"Montagnese S, et al. · Kumar M, et al. 2020 · PMC8267360"}
];

/* ---------- seed patients (demo roster) ---------- */
const iso = (off) => new Date(Date.now() + off * 86400000).toISOString().slice(0, 10);
const AGO = iso(-90);

/* seed imaging studies — dual-file system:
   visibility "shared" → patient sees it in the portal,
   "private" → doctor-only (never leaves the console) */
const SEED_STUDIES = {
  p1: [
    {id:"s1a", kind:"recon", date: iso(-14), visibility:"shared",
     title:{ar:"إعادة بناء 3D — متابعة استجابة GLP-1", en:"3D Twin — GLP-1 Response Follow-up"},
     finding:"STEATOSIS GRADE II · STIFFNESS 8.2 KPA · FIBROSIS F2"},
    {id:"s1b", kind:"recon", date: iso(-90), visibility:"private",
     title:{ar:"إعادة بناء 3D — خط الأساس", en:"3D Twin — Baseline Scan"},
     finding:"SEVERE STEATOSIS · NODULAR TEXTURE · FIBROSIS F3"}
  ],
  p2: [
    {id:"s2a", kind:"recon", date: iso(-7), visibility:"shared",
     title:{ar:"توأم 3D — فحص دوري سنوي", en:"3D Twin — Annual Routine Survey"},
     finding:"MILD STEATOSIS · STIFFNESS 5.4 KPA · FIBROSIS F1"}
  ],
  p3: [
    {id:"s3a", kind:"recon", date: iso(-3), visibility:"private",
     title:{ar:"دوبلر بوابة الكبد مع توأم 3D عالي الدقة", en:"Portal Doppler + High-Res 3D Twin"},
     finding:"COARSE ECHO · ADVANCED FIBROSIS F3 · PV VELOCITY 13.5 CM/S"}
  ]
};

function seedPatients(){
  const mk = (id, name, age, sex, phone, username, password, cond, stage, meld, flags, labs, lastV, nextV, notes, planCond) => ({
    id, name, age, sex, phone, username, password, active: true, createdAt: AGO,
    cond, stage, meld: (meld == null ? "" : meld),
    flags,
    labs,
    lastVisit: iso(lastV), nextVisit: iso(nextV),
    notes: {ar: notes, en: notes},
    plan: planCond ? buildPlan(planCond) : null,
    studies: SEED_STUDIES[id] ? JSON.parse(JSON.stringify(SEED_STUDIES[id])) : []
  });
  return [
    mk("p1","محمود السيد (MRN-88412)",54,"m","+20 100 884 1201","ht.mahmoud","patient123","masld","F2",null,
       ["dm"],{alt:58,ast:52,alb:3.9,bili:1.4,plt:185,inr:1.1,na:139},-14,3,
       "سجل زيارة 3: انخفاض ALT/AST بنسبة 35% بعد بدء GLP-1 والالتزام بالحمية، استقرار التليف عند F2.","masld"),
    mk("p2","سارة محمود (MRN-91204)",42,"f","+20 112 912 0402","ht.sara","patient123","masld","F1",null,
       [],{alt:34,ast:28,alb:4.4,bili:0.8,plt:240,inr:1.0,na:140},-7,28,
       "سجل زيارة 2: استجابة ممتازة لتعديل النمط الغذائي وبرنامج المشي، مؤشرات الكبد طبيعية والتليف F1 خفيف.","masld"),
    mk("p3","خالد يوسف (MRN-72109)",62,"m","+20 101 721 0903","ht.khaled","patient123","masld","F3",14,
       ["dm","varices"],{alt:85,ast:92,alb:3.2,bili:2.4,plt:125,inr:1.3,na:135},-3,-1,
       "سجل زيارة 2: تليف كبدي متقدم F3 مع مقاومة أنسولين وسكري غير منضبط — تحت بروتوكول مكثف ومرشح لمنظار دوالي.","masld"),
    mk("p4","منى عبد الله (MRN-60431)",48,"f","+20 120 604 3104","ht.mona","patient123","aih","active",null,
       ["dm"],{alt:46,ast:40,alb:4.0,bili:1.1,plt:205,inr:1.1,na:138},-45,5,
       "سجل زيارة 1: التهاب كبدي مناعي AIH مع دهون كبدية خفيفة وسكري نوع أول — مستقرة على العلاج المناعي.",null),
    mk("p5","طارق حسني (MRN-55198)",59,"m","+20 115 551 9805","ht.tarek","patient123","masld","F2",null,
       ["dm"],{alt:72,ast:68,alb:3.7,bili:1.6,plt:170,inr:1.2,na:137},-30,14,
       "سجل زيارة 1: ارتفاع إنزيمات كبد مزمن ومرحلة F2 وسمنة مفرطة — متابعة دورية كل 3 أشهر مع خطة علاجية.","masld"),
    mk("p6","فاطمة السيد (حالة معقدة)",58,"f","+20 100 482 3391","ht.fatima92","Fa#92twin","cirrhosis","C",22,
       ["ascites","he"],{alt:42,ast:58,alb:2.5,bili:3.6,plt:62,inr:1.9,na:131},-21,-2,
       "تشمع كبدي متقدم Child-Pugh C مع استسقاء؛ تستجيب لمدرات البول؛ يُراقب الصوديوم والوزن أسبوعيًا.","cirrhosis"),
    mk("p7","محمد عبد الرحمن (جلسات TACE)",62,"m","+20 11 237 8450","ht.mohamed61","Mo#61liver","hcc","active",11,
       ["hosp"],{alt:51,ast:64,alb:3.3,bili:2.8,plt:95,inr:1.4,na:137},-7,4,
       "بعد الجلسة الثانية من الانصمام الشرياني TACE — يُراقب الشهية والوزن عن كثب.","hcc")
  ];
}

/* ---------- follow-up priority engine ----------
   Transparent scoring — the "why" is always shown to the physician. */
function computePriority(p){
  const why = [];
  let s = 0;
  const add = (k, pts) => { s += pts; why.push({k, pts}); };
  const base = (BASE[p.cond] && BASE[p.cond][p.stage]) || 0;
  add("why.base", base);
  if (p.meld !== "" && p.meld != null && !isNaN(+p.meld)){
    const m = +p.meld;
    const pts = m >= 30 ? 45 : m >= 20 ? 28 : m >= 10 ? 12 : 0;
    if (pts) add("why.meld", pts);
  }
  FLAGS.forEach(f => { if (p.flags.indexOf(f.id) > -1) add("fl." + f.id, f.pts); });
  LAB_CRITS.forEach(c => { if (c.test(+p.labs[c.id])) add(c.why, c.pts); });
  const d = daysUntil(p.nextVisit);
  if (d < 0) add("why.late", 12);
  else if (d <= 7) add("why.soon", 5);
  const cat = s >= 60 ? "crit" : s >= 35 ? "high" : s >= 15 ? "mid" : "low";
  return {score: s, cat, why};
}
function daysUntil(dateStr){
  if (!dateStr) return 999;
  const d = new Date(dateStr + "T00:00:00");
  return Math.round((d - new Date(new Date().toISOString().slice(0,10) + "T00:00:00")) / 86400000);
}
const prioClass = {crit:"pb-crit", high:"pb-high", mid:"pb-mid", low:"pb-low"};
const prioI18n  = {crit:"prio.crit", high:"prio.high", mid:"prio.mid", low:"prio.low"};

/* ---------- account generators (ready-made accounts) ---------- */
function genUsername(name, seq){
  const seedr = "abcdefghjkmnpqrstuvwxyz23456789";
  let suffix = "";
  for (let i = 0; i < 3; i++) suffix += seedr[Math.floor(Math.random() * seedr.length)];
  return "ht." + (seq || "") + suffix;
}
function genPassword(){
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  let pwd = "Ht";
  for (let i = 0; i < 8; i++) pwd += chars[Math.floor(Math.random() * chars.length)];
  return pwd + "#";
}
