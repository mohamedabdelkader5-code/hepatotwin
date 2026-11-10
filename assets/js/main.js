/* HepatoTwin — main.js : language, nav, reveal, interactive demo */
"use strict";

/* ============ Language ============ */
const LS_KEY = "hepatotwin.lang";
function currentLang(){ return document.documentElement.lang === "en" ? "en" : "ar"; }

/* lab field labels — shared between builder and language switch */
const LAB_LABELS = {
  alt:{ar:"ALT (SGPT)",en:"ALT (SGPT)"}, ast:{ar:"AST (SGOT)",en:"AST (SGOT)"},
  alb:{ar:"الألبيومين",en:"Albumin"}, bili:{ar:"البيليروبين الكلي",en:"Total bilirubin"},
  plt:{ar:"الصفائح الدموية",en:"Platelet count"}
};
function applyLang(lang){
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (I18N[k] && I18N[k][lang] != null) el.innerHTML = I18N[k][lang];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const k = el.getAttribute("data-i18n-ph");
    if (I18N[k] && I18N[k][lang] != null) el.setAttribute("placeholder", I18N[k][lang]);
  });
  document.querySelectorAll("[data-i18n-label]").forEach(el => {
    const k = el.getAttribute("data-i18n-label");
    if (I18N[k] && I18N[k][lang] != null) el.setAttribute("aria-label", I18N[k][lang]);
  });
  const page = document.body.getAttribute("data-page") || "index";
  if (I18N["title." + page]) document.title = I18N["title." + page][lang];
  document.querySelectorAll(".lang-toggle").forEach(b => { b.textContent = (lang === "ar") ? "EN" : "عربي"; });
  try { localStorage.setItem(LS_KEY, lang); } catch(e){}
  if (typeof renderCurve === "function") renderCurve();
  if (typeof window.reconRender === "function") window.reconRender();
  if (typeof window.studySessionRender === "function") window.studySessionRender();
  /* live-update demo lab labels if the console exists */
  document.querySelectorAll(".lab-name").forEach((el, i) => {
    const f = (typeof FIELDS !== "undefined") ? FIELDS[i] : null;
    if (f && LAB_LABELS[f.id]) el.textContent = LAB_LABELS[f.id][lang];
  });
}

document.addEventListener("DOMContentLoaded", () => {
  let saved = null;
  try { saved = localStorage.getItem(LS_KEY); } catch(e){}
  if (saved === "en" || saved === "ar") applyLang(saved);
  document.querySelectorAll(".lang-toggle").forEach(b => {
    b.addEventListener("click", () => applyLang(currentLang() === "ar" ? "en" : "ar"));
  });
  /* mobile nav */
  const burger = document.querySelector(".nav-burger");
  const mnav = document.querySelector(".mobile-nav");
  if (burger && mnav){
    burger.addEventListener("click", () => mnav.classList.toggle("open"));
    mnav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mnav.classList.remove("open")));
  }
  /* reveal on scroll */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  }, {threshold: .12});
  document.querySelectorAll(".rv").forEach(el => io.observe(el));
});

/* ============ Demo console (platform page) ============ */
const clamp = (v,a,b) => Math.min(b, Math.max(a, v));
const FIELDS = [
  {id:"alt",  min:5,   max:120, step:1,  def:34,  unit:"U/L",   fmt:v=>v},
  {id:"ast",  min:5,   max:120, step:1,  def:29,  unit:"U/L",   fmt:v=>v},
  {id:"alb",  min:2.0, max:5.5, step:.1, def:4.3, unit:"g/dL",  fmt:v=>v.toFixed(1)},
  {id:"bili", min:0.1, max:3.0, step:.1, def:0.8, unit:"mg/dL", fmt:v=>v.toFixed(1)},
  {id:"plt",  min:50,  max:450, step:5,  def:250, unit:"10^9/L",fmt:v=>v}
];
const USG_W = {us0:0, us1:.25, us2:.5, us3:.8, us4:1.0};
const USG_FIB = {us0:0, us1:0, us2:0, us3:.1, us4:.85};

function demoCompute(){
  const g = id => parseFloat(document.getElementById("in-"+id).value);
  const alt=g("alt"), ast=g("ast"), alb=g("alb"), bili=g("bili"), plt=g("plt");
  const usg = document.getElementById("in-usg").value;
  const dm  = document.querySelector(".seg[data-dm] .on").getAttribute("data-v");
  const adh = document.querySelector(".seg[data-adh] .on").getAttribute("data-v");
  const lang = currentLang();

  const altE = clamp((alt-40)/80, 0, 1), astE = clamp((ast-40)/80, 0, 1);
  const s = USG_W[usg];
  const dmF = dm === "2" ? .55 : dm === "1" ? .15 : 0;
  let masld = Math.round(100 * (0.20*altE + 0.15*astE + 0.45*s + 0.20*dmF));

  const pltE = clamp((150-plt)/100, 0, 1);
  const albE = clamp((3.5-alb)/1.5, 0, 1);
  const biliE = clamp((bili-1.2)/1.8, 0, 1);
  const ratio = (alt>0) ? clamp((ast/alt-1), 0, 1) : 0;
  const dm2 = dm === "2" ? 1 : 0;
  let fib = Math.round(100 * (0.28*pltE + 0.22*albE + 0.18*biliE + 0.12*ratio + 0.20*(0.65*USG_FIB[usg] + 0.35*dm2)));

  document.getElementById("g-masld").textContent = masld;
  document.getElementById("g-fib").textContent = fib;
  const mMasld = document.getElementById("m-masld").querySelector("i");
  const mFib = document.getElementById("m-fib").querySelector("i");
  mMasld.style.width = masld + "%";
  mFib.style.width = fib + "%";
  mFib.parentElement.classList.toggle("hot", fib >= 50);
  mMasld.parentElement.classList.toggle("hot", masld >= 65);

  const stages = ["F0","F1","F2","F3","F4"];
  let stageIdx = fib >= 70 ? 4 : fib >= 50 ? 3 : fib >= 30 ? 2 : fib >= 15 ? 1 : 0;
  const track = document.getElementById("stage-track");
  track.querySelectorAll("span").forEach((sp,i) => {
    sp.className = i < stageIdx ? "on" : i === stageIdx ? (stageIdx === 0 ? "next" : "on next") : "";
  });
  const stageLabel = document.getElementById("stage-label");
  stageLabel.textContent = stages[stageIdx];
  stageLabel.style.color = stageIdx >= 3 ? "var(--warn)" : "var(--navy-deep)";

  /* textual interpretation */
  const intKey = stageIdx === 0 ? "demo.stage0" : stageIdx >= 3 ? "demo.stageHi" : "demo.stageMid";
  document.getElementById("g-fib-note").textContent =
    masld >= 65 ? I18N["demo.note.m"][lang] : masld >= 35 ? I18N["demo.note.w"][lang] : I18N["demo.note.l"][lang];

  /* Clinical Baselines (FIB-4 & NFS) */
  const age = 54, bmi = 31.4;
  const isT2D = dm === "2";
  const fib4 = (age * ast) / (plt * Math.sqrt(Math.max(1, alt)));
  const nfs = -1.675 + (0.037 * age) + (0.094 * bmi) + (isT2D ? 1.13 : 0) + (0.99 * (ast / Math.max(1, alt))) - (0.013 * plt) - (0.66 * alb);

  const elFib4 = document.getElementById("val-fib4");
  const elBadgeFib4 = document.getElementById("badge-fib4");
  const elNfs = document.getElementById("val-nfs");
  const elBadgeNfs = document.getElementById("badge-nfs");

  if (elFib4) {
    elFib4.textContent = fib4.toFixed(2);
    if (fib4 < 1.45) {
      elBadgeFib4.textContent = lang === "ar" ? "خطر منخفض (F0-F1)" : "Low Risk (F0-F1)";
      elBadgeFib4.className = "b-badge low";
    } else if (fib4 <= 3.25) {
      elBadgeFib4.textContent = lang === "ar" ? "غير محدد / متابعة" : "Indeterminate";
      elBadgeFib4.className = "b-badge mid";
    } else {
      elBadgeFib4.textContent = lang === "ar" ? "خطر مرتفع (F3-F4)" : "High Risk (F3-F4)";
      elBadgeFib4.className = "b-badge high";
    }
  }

  if (elNfs) {
    elNfs.textContent = nfs.toFixed(2);
    if (nfs < -1.455) {
      elBadgeNfs.textContent = lang === "ar" ? "خطر منخفض (F0-F2)" : "Low Risk (F0-F2)";
      elBadgeNfs.className = "b-badge low";
    } else if (nfs <= 0.675) {
      elBadgeNfs.textContent = lang === "ar" ? "غير محدد" : "Indeterminate";
      elBadgeNfs.className = "b-badge mid";
    } else {
      elBadgeNfs.textContent = lang === "ar" ? "خطر مرتفع (F3-F4)" : "High Risk (F3-F4)";
      elBadgeNfs.className = "b-badge high";
    }
  }

  /* XAI Feature Contribution Weights */
  const elDmVal = document.getElementById("xai-dm-val");
  const elDmBar = document.getElementById("xai-dm-bar");
  const elUsVal = document.getElementById("xai-us-val");
  const elUsBar = document.getElementById("xai-us-bar");
  const elAltVal = document.getElementById("xai-alt-val");
  const elAltBar = document.getElementById("xai-alt-bar");

  const wDm = dm === "2" ? 38 : dm === "1" ? 18 : 6;
  const wUs = Math.round(15 + USG_W[usg] * 25);
  const wAlt = Math.round(10 + clamp((alt+ast)/160, 0, 1) * 28);

  if (elDmVal) { elDmVal.textContent = "+" + wDm + "%"; elDmBar.style.width = wDm + "%"; }
  if (elUsVal) { elUsVal.textContent = "+" + wUs + "%"; elUsBar.style.width = wUs + "%"; }
  if (elAltVal) { elAltVal.textContent = "+" + wAlt + "%"; elAltBar.style.width = wAlt + "%"; }

  /* Update Scenario simulation verdict */
  if (typeof updateScenarioVerdict === "function") {
    updateScenarioVerdict(fib, stageIdx, lang);
  }

  return {fib, adh};
}

/* progression curve */
function renderCurve(){
  const svg = document.getElementById("curve-svg");
  if (!svg) return;
  const state = window.__demoState || {fib: 22, adh: "good"};
  const W=560, H=200, padX=16, padTop=18, padBottom=34;
  const n = 6; /* visits */
  const pts = (k, target) => {
    const start = state.fib;
    const out = [];
    for (let i=0;i<n;i++){
      const t = i/(n-1);
      const end = k === "good" ? start*(1 - 0.55) : Math.min(100, start + (92-start)*0.9);
      const v = start + (end-start)*(t*t*(3-2*t));
      out.push(v);
    }
    return out;
  };
  const good = pts("good"), poor = pts("poor");
  const x = i => padX + i*(W-2*padX)/(n-1);
  const y = v => padTop + (1 - v/100)*(H-padTop-padBottom);
  const line = arr => arr.map((v,i)=> (i? "L":"M") + x(i).toFixed(1) + "," + y(v).toFixed(1)).join(" ");
  const grid = [0,25,50,75,100].map(v => {
    const yy = y(v).toFixed(1);
    return `<line x1="${padX}" y1="${yy}" x2="${W-padX}" y2="${yy}" stroke="var(--line)" stroke-width="1" ${v===0?'':'stroke-dasharray="2 4"'}/>
    <text x="${W-padX}" y="${Number(yy)-4}" text-anchor="end" font-size="9" fill="var(--slate-2)" font-family="var(--f-mono)">${v}</text>`;
  }).join("");
  const lang = currentLang();
  const lblNow = lang==="ar" ? "الآن" : "now";
  const lblV = lang==="ar" ? "الزيارات ←" : "→ visits";
  const dotsG = good.map((v,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3" fill="var(--teal)"/>`).join("");
  const dotsP = poor.map((v,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="2.5" fill="var(--warn)"/>`).join("");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = grid +
    `<path d="${line(poor)}" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="5 4"/>` +
    `<path d="${line(good)}" fill="none" stroke="var(--teal)" stroke-width="2.5"/>` +
    dotsP + dotsG +
    `<circle cx="${x(0)}" cy="${y(state.fib)}" r="5" fill="none" stroke="var(--navy-deep)" stroke-width="2"/>` +
    `<text x="${x(0)}" y="${y(state.fib)-10}" text-anchor="middle" font-size="10" fill="var(--navy-deep)" font-family="var(--f-mono)" font-weight="600">${state.fib}%</text>` +
    `<text x="${x(5)}" y="${H-6}" text-anchor="end" font-size="9" fill="var(--slate-2)" font-family="var(--f-mono)">${lblV}</text>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const panel = document.getElementById("demo-panel");
  if (!panel) return;
  /* build range fields */
  const wrap = document.getElementById("lab-fields");
  FIELDS.forEach(f => {
    const d = document.createElement("div");
    d.className = "field";
    d.innerHTML = `<label><span class="lab-name">${LAB_LABELS[f.id][currentLang()]||LAB_LABELS[f.id].en}</span>
      <span class="val" id="v-${f.id}">${f.fmt(f.def)} ${f.unit}</span></label>
      <input type="range" id="in-${f.id}" min="${f.min}" max="${f.max}" step="${f.step}" value="${f.def}">
      <div class="range-ends"><span>${f.min}</span><span>${f.max}</span></div>`;
    wrap.appendChild(d);
    const inp = d.querySelector("input");
    inp.addEventListener("input", () => {
      document.getElementById("v-"+f.id).textContent = `${f.fmt(parseFloat(inp.value))} ${f.unit}`;
      const st = demoCompute(); window.__demoState = st; renderCurve();
    });
  });
  /* segments (diabetes + adherence) */
  document.querySelectorAll(".seg button").forEach(b => {
    b.addEventListener("click", () => {
      b.parentElement.querySelectorAll("button").forEach(x => x.classList.remove("on"));
      b.classList.add("on");
      const st = demoCompute(); window.__demoState = st; renderCurve();
    });
  });
  document.getElementById("in-usg").addEventListener("change", () => {
    const st = demoCompute(); window.__demoState = st; renderCurve();
  });
  /* initial state */
  window.__demoState = demoCompute();
  renderCurve();
  initDemoOcr();
  initScenarios();
  initAdvisoryModal();
});

/* Scenarios & OCR logic */
let currentPlan = "A";
function updateScenarioVerdict(fib, stageIdx, lang) {
  const vTitle = document.getElementById("verdict-title");
  const vDesc = document.getElementById("verdict-desc");
  if (!vTitle) return;
  const med = parseInt(document.getElementById("in-med-adh")?.value || 85, 10);
  const diet = parseInt(document.getElementById("in-diet-adh")?.value || 70, 10);
  const avg = (med + diet) / 2;

  if (currentPlan === "A") {
    vTitle.textContent = lang === "ar" ? "توقعات الخطة A (حمية وتمارين): استقرار الحالة" : "Plan A Forecast: Stabilization";
    vDesc.textContent = lang === "ar"
      ? `الالتزام بنسبة ${avg.toFixed(0)}% بالحمية والرياضة يساهم في خفض تراكم الدهون واستقرار وظائف الكبد بنسبة ${Math.round(avg * 0.2)}%.`
      : `Adherence of ${avg.toFixed(0)}% to diet and exercise stabilizes steatosis with an expected ${Math.round(avg * 0.2)}% risk containment.`;
  } else if (currentPlan === "B") {
    vTitle.textContent = lang === "ar" ? "توقعات الخطة B (GLP-1 + ستاتين): تراجع ملحوظ" : "Plan B Forecast: Significant Regression";
    vDesc.textContent = lang === "ar"
      ? `الالتزام العالي بنسبة ${avg.toFixed(0)}% يتوقع خفض خطر التليف بنسبة ${Math.round(avg * 0.32)}% وتحسين مقاومة الإنسولين.`
      : `High adherence (${avg.toFixed(0)}%) projects a ${Math.round(avg * 0.32)}% reduction in fibrosis progression and glycemic improvement.`;
  } else {
    vTitle.textContent = lang === "ar" ? "توقعات الخطة C (ريسميتيروم مزدوج): استهداف مباشر" : "Plan C Forecast: Targeted Hepatic Regression";
    vDesc.textContent = lang === "ar"
      ? `العلاج الموجه لمستقبلات الكبد يتوقع تراجع التليف بمقدار مرحلة واحدة (Transition F${stageIdx} → F${Math.max(0, stageIdx-1)}) مع التزام ${avg.toFixed(0)}%.`
      : `Targeted hepatic THR-beta agonist projects a 1-stage regression (F${stageIdx} → F${Math.max(0, stageIdx-1)}) at ${avg.toFixed(0)}% compliance.`;
  }
}

function initScenarios() {
  const btns = document.querySelectorAll(".scenario-btn");
  btns.forEach(b => {
    b.addEventListener("click", () => {
      btns.forEach(x => x.classList.remove("on"));
      b.classList.add("on");
      currentPlan = b.getAttribute("data-plan") || "A";
      demoCompute();
    });
  });

  const inMed = document.getElementById("in-med-adh");
  const inDiet = document.getElementById("in-diet-adh");
  const valMed = document.getElementById("val-med-adh");
  const valDiet = document.getElementById("val-diet-adh");

  if (inMed && valMed) {
    inMed.addEventListener("input", () => {
      valMed.textContent = inMed.value + "%";
      demoCompute();
    });
  }
  if (inDiet && valDiet) {
    inDiet.addEventListener("input", () => {
      valDiet.textContent = inDiet.value + "%";
      demoCompute();
    });
  }
}

function initDemoOcr() {
  const box = document.getElementById("demo-ocr-box");
  const loader = document.getElementById("demo-ocr-loader");
  if (!box || !loader) return;
  box.addEventListener("click", () => {
    loader.classList.add("active");
    setTimeout(() => {
      loader.classList.remove("active");
      const sample = {alt: 58, ast: 52, alb: 3.9, bili: 1.4, plt: 185};
      Object.keys(sample).forEach(k => {
        const inp = document.getElementById("in-" + k);
        const val = document.getElementById("v-" + k);
        if (inp) {
          inp.value = sample[k];
          const f = FIELDS.find(x => x.id === k);
          if (val && f) val.textContent = `${f.fmt(sample[k])} ${f.unit}`;
        }
      });
      const usg = document.getElementById("in-usg");
      if (usg) usg.value = "us2";
      const dmBtns = document.querySelectorAll(".seg[data-dm] button");
      dmBtns.forEach(b => {
        b.classList.toggle("on", b.getAttribute("data-v") === "2");
      });
      const st = demoCompute();
      window.__demoState = st;
      renderCurve();
    }, 800);
  });
}

function initAdvisoryModal() {
  const modal = document.getElementById("advisory-modal");
  const btnOpen = document.getElementById("btn-open-advisory");
  const btnClose = document.getElementById("btn-close-advisory");
  const btnCancel = document.getElementById("btn-cancel-advisory");
  if (!modal || !btnOpen) return;

  const open = () => {
    const st = window.__demoState || {fib: 25};
    const masld = document.getElementById("g-masld")?.textContent || "0";
    const stage = document.getElementById("stage-label")?.textContent || "F0";
    const fib4 = document.getElementById("val-fib4")?.textContent || "--";
    const nfs = document.getElementById("val-nfs")?.textContent || "--";
    const usText = document.getElementById("in-usg")?.selectedOptions[0]?.text || "";

    const elDual = document.getElementById("rep-dual-goal");
    const elStg = document.getElementById("rep-stage");
    const elBase = document.getElementById("rep-baselines");
    const elUs = document.getElementById("rep-us");
    const elDt = document.getElementById("rep-date");

    if (elDual) elDual.textContent = `MASLD: ${masld}% · Fibrosis Risk: ${st.fib}%`;
    if (elStg) elStg.textContent = `Estimated Stage: ${stage}`;
    if (elBase) elBase.textContent = `FIB-4: ${fib4} · NFS: ${nfs}`;
    if (elUs) elUs.textContent = `Ultrasound: ${usText}`;
    if (elDt) elDt.textContent = new Date().toISOString().split("T")[0];

    modal.classList.add("active");
  };
  const close = () => modal.classList.remove("active");

  btnOpen.addEventListener("click", open);
  if (btnClose) btnClose.addEventListener("click", close);
  if (btnCancel) btnCancel.addEventListener("click", close);
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
}

/* extra demo strings used dynamically */
Object.assign(I18N, {
  "demo.note.l": {ar:"مخاطر منخفضة الآن — راقب الالتزام والسمنة.", en:"Low risk at present — watch adherence and weight."},
  "demo.note.w": {ar:"مخاطر متوسطة تستحق متابعة أدق وخطة واضحة.", en:"Moderate risk — deserves closer follow-up and a clear plan."},
  "demo.note.m": {ar:"مخاطر مرتفعة تستدعي تدخلًا فعليًا ونقاشًا مع المريض.", en:"High risk — warrants real intervention and a patient conversation."},
  "demo.stage0": {ar:"لا مؤشر تليف حالي.", en:"No current fibrosis indicator."},
  "demo.stageMid": {ar:"مؤشرات تليف محتملة.", en:"Possible fibrosis indicators."},
  "demo.stageHi": {ar:"مؤشرات تليف متقدم — مطلوب تقييم متخصص.", en:"Advanced fibrosis indicators — specialist assessment needed."}
});

/* ============ Reconstruction viewer (index) : film -> 3D twin via button ============ */
let threeLiverMesh = null;
let threeScene = null, threeCamera = null, threeRenderer = null;

function initThreeLiver() {
  const container = document.getElementById("threejs-liver-container");
  if (!container || threeRenderer || typeof THREE === "undefined") return;
  const w = container.clientWidth || 600;
  const h = container.clientHeight || 420;
  threeScene = new THREE.Scene();
  threeCamera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
  threeCamera.position.set(0, 0, 7.2);

  threeRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  threeRenderer.setSize(w, h);
  threeRenderer.setPixelRatio(window.devicePixelRatio || 1);
  container.appendChild(threeRenderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  threeScene.add(ambientLight);
  const dirLight = new THREE.DirectionalLight(0x45AAA6, 1.4);
  dirLight.position.set(5, 5, 5);
  threeScene.add(dirLight);
  const rimLight = new THREE.DirectionalLight(0x1C3854, 1.0);
  rimLight.position.set(-5, -5, -2);
  threeScene.add(rimLight);

  const geometry = new THREE.SphereGeometry(2.3, 64, 64);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    x *= (x > 0 ? 1.35 : 0.85);
    y *= 0.72;
    z *= 0.65;
    pos.setXYZ(i, x, y, z);
  }
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    color: 0x9a3412,
    roughness: 0.45,
    metalness: 0.2
  });

  threeLiverMesh = new THREE.Mesh(geometry, material);
  threeScene.add(threeLiverMesh);

  let isDragging = false, prevPos = { x: 0, y: 0 };
  container.addEventListener('mousedown', (e) => { isDragging = true; prevPos = { x: e.clientX, y: e.clientY }; });
  window.addEventListener('mouseup', () => isDragging = false);
  window.addEventListener('mousemove', (e) => {
    if (!isDragging || !threeLiverMesh) return;
    const dx = e.clientX - prevPos.x;
    const dy = e.clientY - prevPos.y;
    threeLiverMesh.rotation.y += dx * 0.008;
    threeLiverMesh.rotation.x += dy * 0.008;
    prevPos = { x: e.clientX, y: e.clientY };
  });

  container.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) { isDragging = true; prevPos = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }
  }, {passive:true});
  window.addEventListener('touchend', () => isDragging = false);
  window.addEventListener('touchmove', (e) => {
    if (!isDragging || !threeLiverMesh || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - prevPos.x;
    const dy = e.touches[0].clientY - prevPos.y;
    threeLiverMesh.rotation.y += dx * 0.008;
    threeLiverMesh.rotation.x += dy * 0.008;
    prevPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, {passive:true});

  function animate() {
    requestAnimationFrame(animate);
    if (!isDragging && threeLiverMesh) { threeLiverMesh.rotation.y += 0.003; }
    threeRenderer.render(threeScene, threeCamera);
  }
  animate();

  window.addEventListener('resize', () => {
    if (!container || !threeRenderer || !threeCamera) return;
    threeCamera.aspect = container.clientWidth / container.clientHeight;
    threeCamera.updateProjectionMatrix();
    threeRenderer.setSize(container.clientWidth, container.clientHeight);
  });
}

function setThreeStage(stage) {
  if (!threeLiverMesh) return;
  const mat = threeLiverMesh.material;
  const stiff = document.getElementById("three-stiff");
  const nod = document.getElementById("three-nod");
  const vol = document.getElementById("three-vol");

  document.querySelectorAll(".stage-btn").forEach(b => {
    b.classList.toggle("on", b.getAttribute("data-st") === stage);
  });

  if (stage === 'F0') {
    mat.color.setHex(0xb91c1c);
    mat.roughness = 0.25;
    if (stiff) stiff.textContent = "4.2 kPa";
    if (nod) nod.textContent = "0.04 / 1.0";
    if (vol) vol.textContent = "1,480 cm³";
  } else if (stage === 'F1') {
    mat.color.setHex(0xa83216);
    mat.roughness = 0.35;
    if (stiff) stiff.textContent = "5.8 kPa";
    if (nod) nod.textContent = "0.18 / 1.0";
    if (vol) vol.textContent = "1,510 cm³";
  } else if (stage === 'F2') {
    mat.color.setHex(0x9a3412);
    mat.roughness = 0.45;
    if (stiff) stiff.textContent = "7.8 kPa";
    if (nod) nod.textContent = "0.38 / 1.0";
    if (vol) vol.textContent = "1,540 cm³";
  } else if (stage === 'F3') {
    mat.color.setHex(0x853212);
    mat.roughness = 0.65;
    if (stiff) stiff.textContent = "11.4 kPa";
    if (nod) nod.textContent = "0.62 / 1.0";
    if (vol) vol.textContent = "1,580 cm³";
  } else {
    mat.color.setHex(0x712a0d);
    mat.roughness = 0.85;
    if (stiff) stiff.textContent = "17.9 kPa";
    if (nod) nod.textContent = "0.88 / 1.0";
    if (vol) vol.textContent = "1,390 cm³";
  }
}

function initRecon(){
  const viewer = document.getElementById("recon-viewer");
  if (!viewer) return;
  const before = viewer.querySelector(".recon-before");
  const after  = viewer.querySelector(".recon-after");
  const layer3d = document.getElementById("recon-3d-layer");
  const beam   = document.getElementById("recon-beam");
  const cta    = document.getElementById("recon-cta");
  const ctaLbl = document.getElementById("recon-cta-label");
  const state  = document.getElementById("recon-state");
  const status = document.getElementById("recon-status");
  const marks  = viewer.querySelectorAll(".lesion-dot, .lesion-chip, .data-chip");

  const btnFilm = document.getElementById("btn-mode-film");
  const btn2D = document.getElementById("btn-mode-2d");
  const btn3D = document.getElementById("btn-mode-3d");

  const isRTL   = () => document.documentElement.dir === "rtl";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t = k => (typeof I18N !== "undefined" && I18N[k]) ? I18N[k][currentLang()] : "";

  let phase = "film";   /* film | busy | done */
  let prog  = 0;        /* 0..100 */
  let raf   = null;

  function render(p){
    prog = Math.max(0, Math.min(100, p));
    if (isRTL()){
      after.style.clipPath = "inset(0 0 0 " + (100 - prog) + "%)";
      beam.style.right = prog + "%"; beam.style.left = "auto";
    } else {
      after.style.clipPath = "inset(0 " + (100 - prog) + "% 0 0)";
      beam.style.left = prog + "%"; beam.style.right = "auto";
    }
  }

  function setPhase(next){
    phase = next;
    try{ document.dispatchEvent(new CustomEvent("recon:phase", {detail: next})); }catch(e){}
    if (state){
      state.dataset.state = next;
      state.textContent = t("recon.state." + next);
    }
    if (next === "film"){
      cta.classList.remove("done");
      cta.disabled = false;
      ctaLbl.textContent = t("recon.cta");
      if (status) status.textContent = "SCAN UPLOADED · READY";
    } else if (next === "busy"){
      cta.disabled = true;
      ctaLbl.textContent = t("recon.busy");
    } else {
      cta.classList.add("done");
      cta.disabled = false;
      ctaLbl.textContent = t("recon.replay");
      if (status) status.textContent = "RECONSTRUCTION COMPLETE · LESION FLAGGED";
    }
  }

  const showMarks = v => marks.forEach(m => m.classList.toggle("in", v));

  function finish(){
    render(100);
    beam.style.opacity = 0;
    showMarks(true);
    setPhase("done");
  }

  function sweep(){
    if (raf) cancelAnimationFrame(raf);
    setPhase("busy");
    showMarks(false);
    beam.style.opacity = 1;
    if (reduced){ finish(); return; }
    const dur = 2600, t0 = performance.now();
    const ease = x => x < .5 ? 2*x*x : 1 - Math.pow(-2*x + 2, 2)/2;
    (function step(now){
      const k = Math.min(1, ((now || t0) - t0)/dur);
      render(ease(k)*100);
      if (status) status.textContent = "RECONSTRUCTING · " + String(Math.round(prog)).padStart(2, "0") + "%";
      if (k < 1) raf = requestAnimationFrame(step);
      else { raf = null; finish(); }
    })(t0);
  }

  function reset(){
    if (raf){ cancelAnimationFrame(raf); raf = null; }
    showMarks(false);
    beam.style.opacity = 0;
    render(0);
    setPhase("film");
  }

  if (cta) cta.addEventListener("click", () => {
    if (phase === "busy") return;
    if (phase === "done"){ reset(); setTimeout(sweep, 450); }
    else sweep();
  });

  /* Mode buttons handlers */
  const setMode = (mode) => {
    if (btnFilm) btnFilm.classList.toggle("on", mode === "film");
    if (btn2D) btn2D.classList.toggle("on", mode === "2d");
    if (btn3D) btn3D.classList.toggle("on", mode === "3d");

    if (mode === "3d") {
      if (layer3d) layer3d.classList.add("active");
      initThreeLiver();
      if (status) status.textContent = "3D DIGITAL TWIN · INTERACTIVE MORPHOMETRY";
    } else {
      if (layer3d) layer3d.classList.remove("active");
      if (mode === "film") {
        reset();
      } else {
        finish();
      }
    }
  };

  if (btnFilm) btnFilm.addEventListener("click", () => setMode("film"));
  if (btn2D) btn2D.addEventListener("click", () => setMode("2d"));
  if (btn3D) btn3D.addEventListener("click", () => setMode("3d"));

  /* 3D stage buttons */
  document.querySelectorAll(".stage-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setThreeStage(btn.getAttribute("data-st") || "F2");
    });
  });

  /* re-apply when language / direction flips */
  window.reconRender = () => { render(prog); setPhase(phase); };

  render(0);
  setPhase("film");
  const io = new IntersectionObserver(ents => {
    ents.forEach(en => { if (en.isIntersecting){ io.disconnect(); if (reduced) finish(); else setTimeout(sweep, 550); } });
  }, {threshold:.35});
  io.observe(viewer);
}
document.addEventListener("DOMContentLoaded", initRecon);
