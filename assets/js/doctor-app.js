"use strict";
/* ============================================================
   HepatoTwin — Physician Console application
   Login · overview · roster (auto-priority + manual order +
   filters + search) · profile drawer · plans · accounts ·
   new-patient wizard · patient portal · templates view
   ============================================================ */

/* ---------- tiny DOM helpers ---------- */
const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = (k, n) => L(k).replace("{n}", n);

/* ---------- state ---------- */
const LS_DATA = "hepatotwin.console.v1";
const LS_SESS = "hepatotwin.console.session";
let S = null;      /* {patients:[], seq, manual, order} */
let sess = null;   /* {role:'doctor'} | {role:'patient', id} */
const UI = { view:"overview", q:"", cond:"all", prio:"all", fu:"all", plan:"all",
             drawerId:null, tab:"file", loginRole:"doctor" };

function loadState(){
  try{ const raw = localStorage.getItem(LS_DATA);
    if (raw){ const s = JSON.parse(raw);
      if (s && s.patients && s.patients.length && s.patients[0].name.includes("MRN")){
        /* migrate: guarantee the dual-file studies array on every patient */
        s.patients.forEach((p) => {
          if (!Array.isArray(p.studies)) p.studies = SEED_STUDIES[p.id] ? JSON.parse(JSON.stringify(SEED_STUDIES[p.id])) : [];
        });
        return s;
      } } }catch(e){}
  return { patients: seedPatients(), seq: 100, manual:false, order:null };
}
function saveState(){ try{ localStorage.setItem(LS_DATA, JSON.stringify(S)); }catch(e){} }
function saveSession(){ try{ sess ? sessionStorage.setItem(LS_SESS, JSON.stringify(sess)) : sessionStorage.removeItem(LS_SESS); }catch(e){} }
const byId = (id) => S.patients.find((p) => p.id === id);

/* ---------- follow-up day labels ---------- */
function daysLabel(d){
  if (d < 0)  return fmt("fu.late", -d);
  if (d === 0) return L("fu.today");
  if (d <= 7) return fmt("fu.soon", d);
  return fmt("fu.far", d);
}
const nvClass = (d) => d < 0 ? "late" : d <= 7 ? "soon" : "ok";

/* ---------- stage options helper ---------- */
function stageOptions(condId, selected){
  const c = CONDITIONS[condId];
  return c ? c.stages.map((st) => `<option value="${st}" ${st === selected ? "selected" : ""}>${esc(L(c.stageI18n + st))}</option>`).join("") : "";
}
function condOptions(selected){
  return Object.keys(CONDITIONS).map((c) => `<option value="${c}" ${c === selected ? "selected" : ""}>${esc(L(CONDITIONS[c].i18n))}</option>`).join("");
}
function badge(pr){
  return `<span class="pb ${prioClass[pr.cat]}">${esc(L(prioI18n[pr.cat]))}<b class="sc">${pr.score}</b></span>`;
}
function planDots(p){
  const hasN = !!(p.plan && p.plan.nutrition);
  const hasS = !!(p.plan && p.plan.sleep);
  return `<span class="pd ${hasN ? "on" : "off"}" title="${esc(L("plan.nut"))}">${esc(L("plan.nut"))}</span><span class="pd ${hasS ? "on" : "off"}" title="${esc(L("plan.sleep"))}">${esc(L("plan.sleep"))}</span>`;
}

/* ---------- ordering (auto by condition severity / manual by physician) ---------- */
function orderedList(){
  const list = S.patients.map((p) => ({ p: p, pr: computePriority(p) }));
  if (S.manual && S.order && S.order.length){
    const inOrder = S.order.map((id) => list.find((x) => x.p.id === id)).filter(Boolean);
    const rest = list.filter((x) => !S.order.includes(x.p.id));
    return inOrder.concat(rest);
  }
  return list.sort((a, b) => b.pr.score - a.pr.score);
}
function movePatient(id, dir){
  if (!S.manual || !S.order) S.order = orderedList().map((x) => x.p.id);
  S.manual = true;
  const i = S.order.indexOf(id);
  const j = i + (dir === "up" ? -1 : 1);
  if (i < 0 || j < 0 || j >= S.order.length) return;
  const t = S.order[i]; S.order[i] = S.order[j]; S.order[j] = t;
  saveState(); renderPatients();
}
function toggleOrder(){
  if (S.manual){ S.manual = false; S.order = null; saveState(); toast(L("t.order.auto")); renderPatients(); }
  else { S.manual = true; S.order = orderedList().map((x) => x.p.id); saveState(); renderPatients(); }
}

/* ---------- filtering ---------- */
function filteredList(){
  const q = UI.q.trim().toLowerCase();
  return orderedList().filter(({p, pr}) => {
    if (UI.cond !== "all" && p.cond !== UI.cond) return false;
    if (UI.prio !== "all" && pr.cat !== UI.prio) return false;
    const d = daysUntil(p.nextVisit);
    if (UI.fu === "late" && d >= 0) return false;
    if (UI.fu === "soon" && !(d >= 0 && d <= 7)) return false;
    if (UI.plan === "hasplan" && !p.plan) return false;
    if (UI.plan === "noplan" && p.plan) return false;
    if (q){
      const hay = [p.name, p.phone, p.username, T9(p.notes)].join(" ").toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
}

/* ---------- language ---------- */
function applyDocLang(lang){
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (window.I18N && I18N[k] && I18N[k][lang] != null) el.innerHTML = I18N[k][lang];
  });
  $$("[data-doc]").forEach((el) => {
    const k = el.getAttribute("data-doc");
    if (DOC_I18N[k]) el.innerHTML = DOC_I18N[k][lang];
  });
  if (window.I18N && I18N["title.doctor"]) document.title = I18N["title.doctor"][lang];
  $$(".lang-toggle").forEach((b) => { b.textContent = (lang === "ar") ? "EN" : "عربي"; });
  try{ localStorage.setItem("hepatotwin.lang", lang); }catch(e){}
  renderAll();
}
function renderAll(){
  const hint = $("#login-hint");
  if (hint) hint.textContent = L(UI.loginRole === "doctor" ? "doc.hint.doc" : "doc.hint.pat");
  if (sess && sess.role === "doctor"){
    renderView();
    if (UI.drawerId && $("#drawer") && !$("#drawer").hidden) renderDrawer();
  } else if (sess && sess.role === "patient"){
    renderPortal();
  }
}

/* ---------- login / session ---------- */
function showLogin(){
  $("#login-view").hidden = false;
  $("#app-view").hidden = true;
  $("#portal-view").hidden = true;
  $("#login-err").hidden = true;
  $("#login-user").value = ""; $("#login-pass").value = "";
}
function setLoginRole(role){
  UI.loginRole = role;
  $$(".login-tabs button").forEach((b) => b.classList.toggle("on", b.getAttribute("data-role") === role));
  $("#login-err").hidden = true;
  $("#login-hint").textContent = L(role === "doctor" ? "doc.hint.doc" : "doc.hint.pat");
}
function tryLogin(user, pass){
  if (UI.loginRole === "doctor"){
    if (!user || !pass){ $("#login-err").hidden = false; $("#login-err").textContent = L("doc.login.err"); return; }
    sess = { role: "doctor", name: "Dr. Ahmed Tarek", clinic: "Specialized Liver Clinic 4B" };
    saveSession();
    enterApp();
  } else {
    const u = (user || "").trim().toLowerCase();
    const p = S.patients.find((x) => (x.username.toLowerCase() === u || (x.name && x.name.toLowerCase().includes(u))) && (pass ? x.password === pass : true) && x.active);
    if (!p){ $("#login-err").hidden = false; $("#login-err").textContent = L("doc.login.err"); return; }
    sess = { role: "patient", id: p.id }; saveSession(); renderPortal();
  }
}
function logout(){
  sess = null; saveSession();
  closeDrawer(true); closeNew();
  window.location.href = "login.html";
}
function enterApp(){
  $("#login-view").hidden = true;
  $("#portal-view").hidden = true;
  $("#app-view").hidden = false;
  const roleEl = $(".doc-role b");
  if (roleEl) {
    const isEn = document.documentElement.lang === "en";
    roleEl.innerHTML = isEn
      ? `Dr. Ahmed Tarek <span style="display:block;font-size:0.75rem;font-weight:normal;color:var(--teal)">Consultant Hepatologist · Clinic 4B</span>`
      : `د. أحمد طارق <span style="display:block;font-size:0.75rem;font-weight:normal;color:var(--teal)">استشاري الكبد · عيادة 4B</span>`;
  }
  UI.view = "overview";
  renderView();
}

/* ---------- sidebar / view switching ---------- */
function renderView(){
  const v = UI.view;
  $$("#app-view .doc-view").forEach((d) => { d.hidden = d.id !== "view-" + v; });
  $$(".doc-nav button").forEach((b) => b.classList.toggle("on", b.getAttribute("data-view") === v));
  if (v === "overview") renderOverview();
  else if (v === "patients") renderPatients();
  else if (v === "templates") renderTemplates();
}

/* ---------- overview ---------- */
function renderOverview(){
  const list = orderedList();
  const soon = list.filter(({p}) => { const d = daysUntil(p.nextVisit); return d >= 0 && d <= 7; }).length;
  const late = list.filter(({p}) => daysUntil(p.nextVisit) < 0).length;
  const crit = list.filter(({pr}) => pr.cat === "crit").length;
  const top = list.slice(0, 5);
  const upc = list.filter(({p}) => daysUntil(p.nextVisit) >= 0)
                  .sort((a, b) => new Date(a.p.nextVisit) - new Date(b.p.nextVisit)).slice(0, 5);
  const rowTop = ({p, pr}) => `
    <div class="ov-row" data-act="open" data-id="${p.id}">
      <div><span class="nm">${esc(p.name)}</span><span class="mt">${esc(L(CONDITIONS[p.cond].i18n))} · ${esc(L(CONDITIONS[p.cond].stageI18n + p.stage))}</span></div>
      <div class="right">${badge(pr)}</div>
    </div>`;
  const rowUpc = ({p, pr}) => {
    const d = daysUntil(p.nextVisit);
    return `
    <div class="ov-row" data-act="open" data-id="${p.id}">
      <div><span class="nm">${esc(p.name)}</span><span class="mt mono">${esc(p.nextVisit)}</span></div>
      <div class="right"><span class="nv ${nvClass(d)}">${esc(daysLabel(d))}</span></div>
    </div>`;
  };
  $("#view-overview").innerHTML = `
    <span class="doc-k">${esc(L("doc.ov.k"))}</span>
    <h2 class="doc-h">${esc(L("doc.ov.h"))}</h2>
    <p class="doc-sub">${esc(L("doc.ov.sub"))}</p>
    <div class="stat-cards">
      <div class="stc"><b>${S.patients.length}</b><span>${esc(L("doc.st.total"))}</span></div>
      <div class="stc hot"><b>${crit}</b><span>${esc(L("doc.st.crit"))}</span></div>
      <div class="stc soon"><b>${soon}</b><span>${esc(L("doc.st.soon"))}</span></div>
      <div class="stc hot"><b>${late}</b><span>${esc(L("doc.st.late"))}</span></div>
    </div>
    <div class="ov-grid">
      <div class="ov-card"><h4>${esc(L("doc.ov.top"))}<span class="mono">AUTO-RANKED</span></h4>
        ${top.map(rowTop).join("") || `<div class="ov-empty">${esc(L("doc.empty"))}</div>`}
      </div>
      <div class="ov-card"><h4>${esc(L("doc.ov.up"))}<span class="mono">BY DATE</span></h4>
        ${upc.map(rowUpc).join("") || `<div class="ov-empty">${esc(L("doc.empty"))}</div>`}
      </div>
    </div>`;
}

/* ---------- patients list ---------- */
function renderPatients(){
  $("#view-patients").innerHTML = `
    <span class="doc-k">${esc(L("doc.pl.k"))}</span>
    <h2 class="doc-h">${esc(L("doc.pl.h"))}</h2>
    <p class="doc-sub">${esc(L("doc.pl.sub"))}</p>
    <div class="pat-toolbar">
      <input type="search" id="flt-q" placeholder="${esc(L("doc.search.ph"))}" value="${esc(UI.q)}" autocomplete="off">
      <select id="flt-cond">
        <option value="all">${esc(L("doc.f.cond"))} — ${esc(L("doc.f.all"))}</option>
        ${Object.keys(CONDITIONS).map((c) => `<option value="${c}" ${UI.cond === c ? "selected" : ""}>${esc(L(CONDITIONS[c].i18n))}</option>`).join("")}
      </select>
      <select id="flt-prio">
        <option value="all">${esc(L("doc.f.prio"))} — ${esc(L("doc.f.all"))}</option>
        ${["crit","high","mid","low"].map((k) => `<option value="${k}" ${UI.prio === k ? "selected" : ""}>${esc(L(prioI18n[k]))}</option>`).join("")}
      </select>
      <select id="flt-fu">
        <option value="all">${esc(L("doc.f.fu"))} — ${esc(L("doc.f.all"))}</option>
        <option value="late" ${UI.fu === "late" ? "selected" : ""}>${esc(L("doc.f.late"))}</option>
        <option value="soon" ${UI.fu === "soon" ? "selected" : ""}>${esc(L("doc.f.soon"))}</option>
      </select>
      <select id="flt-plan">
        <option value="all">${esc(L("doc.f.plan"))} — ${esc(L("doc.f.all"))}</option>
        <option value="hasplan" ${UI.plan === "hasplan" ? "selected" : ""}>${esc(L("doc.f.hasplan"))}</option>
        <option value="noplan" ${UI.plan === "noplan" ? "selected" : ""}>${esc(L("doc.f.noplan"))}</option>
      </select>
      <button type="button" class="order-badge ${S.manual ? "manual" : "auto"}" data-act="order-toggle" title="${esc(L(S.manual ? "doc.order.hint.manual" : "doc.order.hint.auto"))}">
        <i></i>${esc(L(S.manual ? "doc.order.manual" : "doc.order.auto"))}
      </button>
    </div>
    <div id="pat-count" class="pat-count"></div>
    <div id="pat-list" class="pat-list"></div>`;
  const q = $("#flt-q");
  q.addEventListener("input", () => { UI.q = q.value; renderPatList(); });
  ["cond","prio","fu","plan"].forEach((f) => {
    const sel = $("#flt-" + f);
    sel.addEventListener("change", () => { UI[f] = sel.value; renderPatList(); });
  });
  renderPatList();
}
function renderPatList(){
  const list = filteredList();
  const cnt = $("#pat-count");
  if (cnt) cnt.innerHTML = L("doc.count").replace("{n}", "<b>" + list.length + "</b>");
  const box = $("#pat-list");
  if (!box) return;
  const rows = list.map(({p, pr}, i) => {
    const d = daysUntil(p.nextVisit);
    const flagsTxt = p.flags.slice(0, 2).map((f) => `<span class="chip warn">${esc(L("fl." + f))}</span>`).join("");
    const extra = p.flags.length > 2 ? `<span class="chip mono">+${p.flags.length - 2}</span>` : "";
    return `
    <div class="pat-row" data-act="open" data-id="${p.id}">
      <div class="pr-rank mono">${String(i + 1).padStart(2, "0")}</div>
      <div>${badge(pr)}</div>
      <div class="pr-info">
        <b class="pr-name">${esc(p.name)}</b>
        <span class="pr-meta">${esc(p.age)}${p.sex === "f" ? "F" : "M"} · ${esc(p.username)} · ${esc(p.phone)}</span>
        <div class="pr-chips">
          <span class="chip">${esc(L(CONDITIONS[p.cond].i18n))}</span>
          <span class="chip">${esc(L(CONDITIONS[p.cond].stageI18n + p.stage))}</span>
          ${flagsTxt}${extra}
        </div>
      </div>
      <div class="pr-visit">
        <span class="nv ${nvClass(d)}">${esc(daysLabel(d))}</span>
        <small>${esc(p.nextVisit)}</small>
      </div>
      <div class="pr-plan">${planDots(p)}</div>
      <div class="pr-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-act="open" data-id="${p.id}">${esc(L("doc.open"))}</button>
        <button type="button" class="pr-arrow" data-act="up" data-id="${p.id}" aria-label="${esc(L("doc.a11y.up"))}" title="${esc(L("doc.a11y.up"))}">↑</button>
        <button type="button" class="pr-arrow" data-act="down" data-id="${p.id}" aria-label="${esc(L("doc.a11y.down"))}" title="${esc(L("doc.a11y.down"))}">↓</button>
      </div>
    </div>`;
  }).join("");
  box.innerHTML = rows || `<div class="pat-empty">${esc(L("doc.empty"))}</div>`;
}

/* ---------- patient profile drawer ---------- */
function openDrawer(id, tab){
  UI.drawerId = id; UI.tab = tab || "file";
  $("#drawer-mask").hidden = false;
  $("#drawer").hidden = false;
  document.body.style.overflow = "hidden";
  renderDrawer();
}
function closeDrawer(force){
  if (UI.drawerId == null && $("#drawer").hidden) return;
  UI.drawerId = null;
  $("#drawer-mask").hidden = true;
  $("#drawer").hidden = true;
  document.body.style.overflow = "";
  if (force) return;
}
function renderDrawer(){
  const p = byId(UI.drawerId);
  if (!p){ closeDrawer(true); return; }
  const pr = computePriority(p);
  const showSave = (UI.tab === "file" || UI.tab === "acc") || (UI.tab === "plan" && !!p.plan);
  const viewerHref = "index.html?patient=" + encodeURIComponent(p.id);
  $("#drawer").innerHTML = `
   <div class="dr-head">
     <div class="dr-head-top">
       <div>
         <h3>${esc(p.name)}</h3>
         <span class="mono">${esc(p.username)} · ${esc(String(p.id).toUpperCase())} · ${esc(p.phone)}</span>
       </div>
       <div class="dr-head-actions">
         <a class="btn btn-ghost btn-sm dr-viewer-btn" href="${viewerHref}" title="${esc(L("std.open"))}">
           <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z"/><path d="M3 15l5-5 4 4 3-3 6 6"/></svg>${esc(L("doc.pr.viewer"))}</a>
         <button type="button" class="dr-close" data-act="close" aria-label="✕">✕</button>
       </div>
     </div>
     <div class="dr-prio">
       <span style="font-size:12px;font-weight:600;color:var(--slate)">${esc(L("doc.pr.prio"))}</span>
       ${badge(pr)}
       <details class="dr-why">
         <summary>${esc(L("doc.pr.why"))}</summary>
         <ul>${pr.why.map((w) => `<li><span>${esc(L(w.k))}</span><b>+${w.pts}</b></li>`).join("")}</ul>
       </details>
     </div>
     <div class="dr-tabs">
       <button type="button" class="${UI.tab === "file" ? "on" : ""}" data-act="tab" data-tab="file">${esc(L("doc.pr.tab.file"))}</button>
       <button type="button" class="${UI.tab === "plan" ? "on" : ""}" data-act="tab" data-tab="plan">${esc(L("doc.pr.tab.plan"))}</button>
       <button type="button" class="${UI.tab === "studies" ? "on" : ""}" data-act="tab" data-tab="studies">${esc(L("doc.pr.tab.studies"))}</button>
       <button type="button" class="${UI.tab === "assessment" ? "on" : ""}" data-act="tab" data-tab="assessment">${esc(L("doc.pr.tab.assessment") || "دعم القرار AI")}</button>
       <button type="button" class="${UI.tab === "acc" ? "on" : ""}" data-act="tab" data-tab="acc">${esc(L("doc.pr.tab.acc"))}</button>
     </div>
   </div>
   <div class="dr-body" id="dr-body">${UI.tab === "file" ? fileTabHTML(p) : UI.tab === "plan" ? planTabHTML(p) : UI.tab === "studies" ? studiesTabHTML(p) : UI.tab === "assessment" ? assessmentTabHTML(p) : accTabHTML(p)}</div>
   <div class="dr-foot">
     <button type="button" class="btn btn-ghost" data-act="close">${esc(L("new.cancel"))}</button>
     ${showSave ? `<button type="button" class="btn btn-primary" data-act="save">${esc(L("doc.pr.save"))}</button>` : ""}
   </div>`;
}

/* ----- tab 5 : clinical assessment & decision support ----- */
function assessmentTabHTML(p){
  const alt = (p.labs && p.labs.alt) || 35;
  const ast = (p.labs && p.labs.ast) || 30;
  const plt = (p.labs && p.labs.plt) || 200;
  const alb = (p.labs && p.labs.alb) || 4.0;
  const age = p.age || 50;
  const isT2D = p.flags && p.flags.indexOf("diabetes") > -1;
  const bmi = 31.0;

  const fib4 = (age * ast) / (plt * Math.sqrt(Math.max(1, alt)));
  const nfs = -1.675 + (0.037 * age) + (0.094 * bmi) + (isT2D ? 1.13 : 0) + (0.99 * (ast / Math.max(1, alt))) - (0.013 * plt) - (0.66 * alb);

  const stage = p.stage || "F1";
  const stageNum = stage.indexOf("4") > -1 ? 4 : stage.indexOf("3") > -1 ? 3 : stage.indexOf("2") > -1 ? 2 : stage.indexOf("1") > -1 ? 1 : 0;
  const riskPct = Math.min(95, Math.max(10, Math.round(20 + stageNum * 18 + (isT2D ? 15 : 0) + (ast > 40 ? 10 : 0))));

  return `
  <div class="dr-assessment">
    <div class="frm-sec">
      <h5>${esc(L("demo.baselines.title") || "المرجعيات السريرية المعتمدة (EASL/AASLD)")}</h5>
      <div class="as-grid">
        <div class="as-card">
          <b>FIB-4 Index (Score)</b>
          <div class="as-val">${fib4.toFixed(2)}</div>
          <span class="b-badge ${fib4 < 1.45 ? 'low' : fib4 <= 3.25 ? 'mid' : 'high'}">
            ${fib4 < 1.45 ? 'Low Risk (<1.45)' : fib4 <= 3.25 ? 'Indeterminate (1.45-3.25)' : 'High Risk (>3.25)'}
          </span>
        </div>
        <div class="as-card">
          <b>NAFLD Fibrosis Score (NFS)</b>
          <div class="as-val">${nfs.toFixed(2)}</div>
          <span class="b-badge ${nfs < -1.455 ? 'low' : nfs <= 0.675 ? 'mid' : 'high'}">
            ${nfs < -1.455 ? 'Low Risk (<-1.455)' : nfs <= 0.675 ? 'Indeterminate' : 'High Risk (>0.675)'}
          </span>
        </div>
      </div>
    </div>

    <div class="frm-sec">
      <h5>${esc(L("demo.xai.title") || "التقييم الثنائي الهدف والتنبؤ المبكر (Dual-Goal AI)")}</h5>
      <div class="as-card" style="margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <b>${esc(L("demo.g2") || "خطر تطور التليف الكبدي")}</b>
            <div class="as-val" style="color:var(--teal-deep)">${riskPct}%</div>
          </div>
          <div style="text-align:end">
            <b>${esc(L("demo.stage") || "المرحلة المقدرة")}</b>
            <span class="mono" style="font-size:18px;font-weight:700;color:var(--navy-deep)">${esc(p.stage || 'F1')}</span>
          </div>
        </div>
        <div style="margin-top:10px;height:8px;background:var(--line);border-radius:99px;overflow:hidden">
          <div style="height:100%;width:${riskPct}%;background:linear-gradient(90deg,var(--teal),var(--warn),#B4443C);border-radius:99px"></div>
        </div>
      </div>

      <div class="as-twin-box">
        <img src="assets/img/twin_after.webp" alt="3D Liver Model">
        <div class="as-twin-info">
          <b>التوأم الرقمي المخصص للحالة: ${esc(p.name)}</b>
          <p class="mono">صلابة الأنسجة التقديرية: ${(4.5 + stageNum * 2.8).toFixed(1)} kPa · درجة العقيدات: ${(0.05 + stageNum * 0.22).toFixed(2)}</p>
          <a href="index.html?patient=${encodeURIComponent(p.id)}" target="_blank" style="display:inline-block;margin-top:6px;font-size:11px;color:var(--teal-soft);text-decoration:underline">
            ← فتح المعاينة التفاعلية ثلاثية الأبعاد (3D Viewer)
          </a>
        </div>
      </div>
    </div>

    <div style="margin-top:6px">
      <button type="button" class="btn btn-primary btn-block" onclick="window.print()" style="justify-content:center">
        <svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
        <span>طباعة التقرير الاستشاري للمريض (Advisory PDF)</span>
      </button>
    </div>
  </div>`;
}

/* ----- tab 1 : data & condition ----- */
function fileTabHTML(p){
  const flagsHtml = FLAGS.map((f) => `
    <label><input type="checkbox" name="pf-flag" value="${f.id}" ${p.flags.indexOf(f.id) > -1 ? "checked" : ""}>${esc(L("fl." + f.id))}</label>`).join("");
  const labsHtml = LABS.map((lb) => `
    <div><label for="pf-lab-${lb.id}">${esc(L("lab." + lb.id))} <i>· ${esc(L("lab." + lb.id + ".u"))}</i></label>
    <input type="number" step="any" id="pf-lab-${lb.id}" value="${esc(p.labs[lb.id])}"></div>`).join("");
  return `
  <div class="frm-sec"><h5>${esc(L("sec.personal"))}</h5>
    <div class="frm-grid">
      <div class="wide"><label>${esc(L("f.name"))}</label><input id="pf-name" value="${esc(p.name)}"></div>
      <div><label>${esc(L("f.age"))}</label><input id="pf-age" type="number" min="0" value="${esc(p.age)}"></div>
      <div><label>${esc(L("f.sex"))}</label><select id="pf-sex">
        <option value="m" ${p.sex === "m" ? "selected" : ""}>${esc(L("f.m"))}</option>
        <option value="f" ${p.sex === "f" ? "selected" : ""}>${esc(L("f.f"))}</option></select></div>
      <div class="wide"><label>${esc(L("f.phone"))}</label><input id="pf-phone" class="mono" value="${esc(p.phone)}"></div>
      <div class="wide"><label>${esc(L("f.notes"))}</label><textarea id="pf-notes">${esc(T9(p.notes))}</textarea></div>
    </div></div>
  <div class="frm-sec"><h5>${esc(L("sec.clinical"))}</h5>
    <div class="frm-grid">
      <div><label>${esc(L("f.cond"))}</label><select id="pf-cond">${condOptions(p.cond)}</select></div>
      <div><label>${esc(L("f.stage"))}</label><select id="pf-stage">${stageOptions(p.cond, p.stage)}</select></div>
      <div><label>${esc(L("f.meld"))}</label><input id="pf-meld" type="number" class="mono" min="6" max="40" value="${esc(p.meld)}"></div>
    </div>
    <div style="font-size:12px;font-weight:600;color:var(--slate);margin:12px 0 8px">${esc(L("f.flags"))}</div>
    <div class="flag-chips">${flagsHtml}</div>
    <div style="font-size:12px;font-weight:600;color:var(--slate);margin:14px 0 8px">${esc(L("f.labs"))}</div>
    <div class="labs-grid">${labsHtml}</div></div>
  <div class="frm-sec"><h5>${esc(L("sec.visits"))}</h5>
    <div class="frm-grid">
      <div><label>${esc(L("f.lastv"))}</label><input id="pf-lastv" type="date" class="mono" value="${esc(p.lastVisit)}"></div>
      <div><label>${esc(L("f.nextv"))}</label><input id="pf-nextv" type="date" class="mono" value="${esc(p.nextVisit)}"></div>
    </div></div>`;
}
function saveFile(p){
  p.name = $("#pf-name").value.trim() || p.name;
  p.age = parseInt($("#pf-age").value, 10) || p.age;
  p.sex = $("#pf-sex").value;
  p.phone = $("#pf-phone").value.trim();
  const nt = $("#pf-notes").value;
  p.notes = (p.notes && typeof p.notes === "object") ? Object.assign({}, p.notes, {[CUR()]: nt}) : nt;
  p.cond = $("#pf-cond").value;
  p.stage = $("#pf-stage").value;
  const mv = $("#pf-meld").value;
  p.meld = mv === "" ? "" : +mv;
  p.flags = $$('input[name="pf-flag"]:checked').map((i) => i.value);
  LABS.forEach((lb) => { p.labs[lb.id] = parseFloat($("#pf-lab-" + lb.id).value) || 0; });
  p.lastVisit = $("#pf-lastv").value || p.lastVisit;
  p.nextVisit = $("#pf-nextv").value || p.nextVisit;
  saveState(); toast(L("t.saved")); renderDrawer(); renderView();
}

/* ----- tab 2 : nutrition & sleep plan ----- */
function planTabHTML(p){
  const tplSelect = `<select id="pln-tpl">${Object.keys(NUTRITION_TEMPLATES).map((c) =>
    `<option value="${c}" ${(p.plan ? p.plan.template === c : c === p.cond) ? "selected" : ""}>${esc(L(CONDITIONS[c].i18n))}</option>`).join("")}</select>`;
  if (!p.plan){
    return `<div class="plan-empty">
      <h5>${esc(L("plan.none.h"))}</h5><p>${esc(L("plan.none.p"))}</p>
      <div class="tpl-bar" style="justify-content:center;margin-bottom:0">
        <span>${esc(L("plan.tpl"))}:</span>${tplSelect}
        <button type="button" class="btn btn-primary" data-act="apply-tpl">${esc(L("plan.apply"))}</button>
      </div></div>`;
  }
  const n = p.plan.nutrition, s = p.plan.sleep;
  const nf = (key, id, wide) => `<div class="${wide ? "wide" : ""}"><label>${esc(L("plan." + key))}</label><textarea id="pln-${id}">${esc(T9(n[key]))}</textarea></div>`;
  const sf = (key, id, wide, mono) => `<div class="${wide ? "wide" : ""}"><label>${esc(L("slp." + key))}</label><input id="pln-${id}" class="${mono ? "mono" : ""}" value="${esc(T9(s[key]))}"></div>`;
  const sleepNote = T9(s && s.note) ? `<div class="wide"><p class="field-note">· ${esc(T9(s.note))}</p></div>` : "";
  return `
  <div class="tpl-bar"><span>${esc(L("plan.tpl"))}:</span>${tplSelect}
    <button type="button" class="btn-sm2" data-act="apply-tpl">${esc(L("plan.apply"))}</button></div>
  <div class="frm-sec"><h5>${esc(L("plan.nut.h"))}</h5>
    <div class="frm-grid">
      ${nf("target", "target")}${nf("protein", "protein")}
      ${nf("meals", "meals", true)}${nf("restrict", "restrict")}${nf("encourage", "enc")}
      ${nf("avoid", "avoid", true)}${nf("note", "nnote", true)}
    </div></div>
  <div class="frm-sec"><h5>${esc(L("plan.sleep.h"))}</h5>
    <div class="frm-grid">
      ${sf("hours", "shours")}${sf("bed", "sbed", false, true)}
      ${sf("wake", "swake", false, true)}${sf("nap", "snap", true)}
      ${sf("rules", "srules", true)}${sleepNote}
    </div></div>
  <p class="plan-src">${esc(L("plan.src"))}</p>`;
}
function applyTemplate(p){
  p.plan = buildPlan($("#pln-tpl").value);
  saveState(); toast(L("plan.applied")); renderDrawer(); renderView();
}
function savePlan(p){
  if (!p.plan) return;
  const setField = (obj, key, val) => {
    obj[key] = (obj[key] && typeof obj[key] === "object") ? Object.assign({}, obj[key], {[CUR()]: val}) : val;
  };
  [["target","target"],["protein","protein"],["meals","meals"],["restrict","restrict"],["encourage","enc"],["avoid","avoid"],["note","nnote"]]
    .forEach(([k, id]) => setField(p.plan.nutrition, k, $("#pln-" + id).value));
  [["hours","shours"],["bed","sbed"],["wake","swake"],["nap","snap"],["rules","srules"]]
    .forEach(([k, id]) => setField(p.plan.sleep, k, $("#pln-" + id).value));
  saveState(); toast(L("t.saved")); renderDrawer(); renderView();
}

/* ----- tab 3 : patient account ----- */
function accTabHTML(p){
  return `
  <div class="acc-block">
    <div class="frm-grid">
      <div><label>${esc(L("acc.user"))}</label><input id="acc-user" class="mono" value="${esc(p.username)}"></div>
      <div><label>${esc(L("acc.pass"))}</label><input id="acc-pass" class="mono" value="${esc(p.password)}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
      <button type="button" class="btn-sm2" data-act="regen">${esc(L("acc.regen"))}</button>
      <button type="button" class="btn-sm2" data-act="copy" data-copy="user">${esc(L("acc.copy"))} · ${esc(L("doc.user"))}</button>
      <button type="button" class="btn-sm2" data-act="copy" data-copy="pass">${esc(L("acc.copy"))} · ${esc(L("doc.pass"))}</button>
    </div>
    <label style="display:inline-flex;align-items:center;gap:8px;margin-top:14px;font-size:12.5px;font-weight:600;color:var(--slate);cursor:pointer">
      <input type="checkbox" id="acc-active" ${p.active ? "checked" : ""} style="width:auto;accent-color:var(--teal)">${esc(L("acc.active"))}</label>
  </div>
  <p class="acc-meta mono">${esc(L("acc.created"))} ${esc(p.createdAt)}</p>
  <p class="acc-meta">${esc(L("acc.note"))}</p>
  <p class="acc-warn" id="acc-warn" hidden>${esc(L("acc.exists"))}</p>`;
}
function saveAcc(p){
  const u = $("#acc-user").value.trim();
  if (u && S.patients.some((x) => x.id !== p.id && x.username.toLowerCase() === u.toLowerCase())){
    $("#acc-warn").hidden = false; return;
  }
  p.username = u || p.username;
  p.password = $("#acc-pass").value.trim() || p.password;
  p.active = $("#acc-active").checked;
  saveState(); toast(L("t.saved")); renderDrawer(); renderView();
}

/* ----- tab 4 : studies & dual-file archive (general vs private) ----- */
function studiesTabHTML(p){
  const studies = Array.isArray(p.studies) ? p.studies : [];
  const shared  = studies.filter((s) => s.visibility !== "private");
  const priv    = studies.filter((s) => s.visibility === "private");
  const viewerHref = "index.html?patient=" + encodeURIComponent(p.id);

  const card = (s, sec) => `
    <div class="std-card ${sec}">
      <img class="std-thumb" src="assets/img/twin_after.webp" alt="" loading="lazy">
      <div class="std-info">
        <b>${esc(T9(s.title))}</b>
        <span class="mono std-finding">${esc(s.finding || "")}</span>
        <span class="mono std-meta">${esc(s.date)} · ${esc(L("std.kind.recon"))}</span>
      </div>
      <div class="std-actions">
        <span class="std-vis ${s.visibility === "private" ? "priv" : "shar"}">${esc(L(s.visibility === "private" ? "std.private.badge" : "std.shared.badge"))}</span>
        <button type="button" class="btn-sm2" data-act="std-move" data-sid="${esc(s.id)}"
          title="${esc(L(s.visibility === "private" ? "std.move.shared" : "std.move.private"))}">
          ${s.visibility === "private" ? "→ " + esc(L("std.move.shared")) : "→ " + esc(L("std.move.private"))}
        </button>
        <button type="button" class="btn-sm2 std-del" data-act="std-del" data-sid="${esc(s.id)}">${esc(L("std.del"))}</button>
      </div>
    </div>`;

  const section = (kind, arr) => `
    <div class="std-sec ${kind}">
      <div class="std-sec-h">
        ${kind === "private"
          ? `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`
          : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`}
        <div>
          <h6>${esc(L(kind === "private" ? "std.h.private" : "std.h.shared"))}<span class="std-n mono">×${arr.length}</span></h6>
          <p>${esc(L(kind === "private" ? "std.sub.private" : "std.sub.shared"))}</p>
        </div>
      </div>
      ${arr.map((s) => card(s, kind)).join("") || `<div class="std-empty">${esc(L("std.empty"))}</div>`}
    </div>`;

  return `
  <div class="std-cta">
    <div>
      <b>${esc(L("std.open"))}</b>
      <p>${esc(L("std.open.sub"))}</p>
    </div>
    <a class="btn btn-primary" href="${viewerHref}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z"/><path d="M3 15l5-5 4 4 3-3 6 6"/></svg>
      ${esc(L("doc.pr.viewer"))}</a>
  </div>
  <p class="std-explain"><b class="mono">${esc(L("std.k"))}</b><br>${esc(L("std.explain"))}</p>
  ${section("shared", shared)}
  ${section("private", priv)}`;
}
function moveStudy(p, sid){
  if (!Array.isArray(p.studies)) p.studies = [];
  const s = p.studies.find((x) => x.id === sid);
  if (!s) return;
  s.visibility = (s.visibility === "private") ? "shared" : "private";
  saveState(); toast(L(s.visibility === "private" ? "std.t.moved.private" : "std.t.moved.shared"));
  renderDrawer();
}
function deleteStudy(p, sid){
  if (!Array.isArray(p.studies)) p.studies = [];
  p.studies = p.studies.filter((x) => x.id !== sid);
  saveState(); toast(L("std.t.del"));
  renderDrawer();
}

/* ---------- new patient wizard (ready-made account) ---------- */
function openNew(){
  $("#modal-mask").hidden = false;
  const m = $("#modal-new"); m.hidden = false;
  const defCond = "masld";
  m.innerHTML = `<div class="modal-in">
    <span class="doc-k">${esc(L("new.k"))}</span>
    <h3>${esc(L("new.h"))}</h3>
    <p class="mp">${esc(L("new.p"))}</p>
    <div class="frm-grid">
      <div class="wide"><label>${esc(L("f.name"))}</label><input id="new-name" autocomplete="off"></div>
      <div><label>${esc(L("f.age"))}</label><input id="new-age" type="number" min="0" value="40"></div>
      <div><label>${esc(L("f.sex"))}</label><select id="new-sex">
        <option value="m">${esc(L("f.m"))}</option><option value="f">${esc(L("f.f"))}</option></select></div>
      <div class="wide"><label>${esc(L("f.phone"))}</label><input id="new-phone" class="mono" placeholder="+20 ..." autocomplete="off"></div>
      <div><label>${esc(L("f.cond"))}</label><select id="new-cond">${condOptions(defCond)}</select></div>
      <div><label>${esc(L("f.stage"))}</label><select id="new-stage"></select></div>
      <div class="wide"><label>${esc(L("f.nextv"))}</label><input id="new-nextv" type="date" class="mono" value="${iso(14)}"></div>
    </div>
    <div class="acc-block" style="margin-top:18px">
      <div class="frm-grid">
        <div><label>${esc(L("acc.user"))}</label><input id="new-user" class="mono" value="${esc(genUsername("", S.seq))}"></div>
        <div><label>${esc(L("acc.pass"))}</label><input id="new-pass" class="mono" value="${esc(genPassword())}"></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
        <button type="button" class="btn-sm2" data-act="new-gen-user">${esc(L("new.gen"))}</button>
        <button type="button" class="btn-sm2" data-act="new-gen-pass">${esc(L("acc.regen"))}</button>
        <button type="button" class="btn-sm2" data-act="new-copy-pass">${esc(L("acc.copy"))}</button>
      </div>
    </div>
    <p class="acc-warn" id="new-warn" hidden>${esc(L("new.err.name"))}</p>
    <div class="btn-row">
      <button type="button" class="btn btn-ghost" data-act="new-cancel">${esc(L("new.cancel"))}</button>
      <button type="button" class="btn btn-primary" data-act="new-create">${esc(L("new.create"))}</button>
    </div></div>`;
  renderNewStage();
}
function renderNewStage(){
  const c = $("#new-cond").value;
  $("#new-stage").innerHTML = stageOptions(c, CONDITIONS[c].stages[0]);
}
function closeNew(){
  $("#modal-mask").hidden = true;
  $("#modal-new").hidden = true;
}
function createNew(){
  const name = $("#new-name").value.trim();
  if (!name){ $("#new-warn").hidden = false; return; }
  let uname = $("#new-user").value.trim();
  let guard = 0;
  while (uname && S.patients.some((x) => x.username.toLowerCase() === uname.toLowerCase()) && guard < 6){
    uname = genUsername("", S.seq + guard); guard++;
  }
  const p = {
    id: "p" + Date.now().toString(36),
    name: name,
    age: parseInt($("#new-age").value, 10) || 0,
    sex: $("#new-sex").value,
    phone: $("#new-phone").value.trim(),
    username: uname || genUsername("", S.seq),
    password: $("#new-pass").value.trim() || genPassword(),
    active: true, createdAt: iso(0),
    cond: $("#new-cond").value, stage: $("#new-stage").value,
    meld: "", flags: [],
    labs: {alt:0, ast:0, alb:0, bili:0, plt:0, inr:0, na:0},
    lastVisit: iso(0), nextVisit: $("#new-nextv").value || iso(14),
    notes: {ar:"", en:""}, plan: null, studies: []
  };
  S.patients.push(p);
  if (S.manual && S.order) S.order.push(p.id);
  S.seq++;
  saveState();
  try {
    fetch("/api/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(p)
    }).catch(() => {});
  } catch(e) {}
  closeNew();
  toast(L("new.created") + "  " + p.username + " / " + p.password);
  UI.view = "patients"; renderView();
  openDrawer(p.id, "file");
}

/* ---------- patient portal (read-only) ---------- */
function renderPortal(){
  const p = (sess && sess.role === "patient") ? byId(sess.id) : null;
  if (!p){ logout(); return; }
  $("#login-view").hidden = true;
  $("#app-view").hidden = true;
  const pv = $("#portal-view"); pv.hidden = false;
  const d = daysUntil(p.nextVisit);
  const initials = p.name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("");
  const flags = p.flags.map((f) => `<span class="chip warn">${esc(L("fl." + f))}</span>`).join(" ");
  const line = (k, v) => `<div class="pt-line"><b>${esc(k)}</b><span>${v}</span></div>`;
  const nut = p.plan ? ["target","protein","meals","restrict","encourage","avoid","note"]
    .filter((k) => T9(p.plan.nutrition[k])).map((k) => line(L("plan." + k), esc(T9(p.plan.nutrition[k])))).join("") : "";
  const slp = p.plan ? [["hours","slp.hours"],["bed","slp.bed"],["wake","slp.wake"],["nap","slp.nap"],["rules","slp.rules"]]
    .map(([k, lab]) => line(L(lab), esc(T9(p.plan.sleep[k])))).join("") : "";
  /* dual file: the patient only ever sees studies archived to the GENERAL file */
  const sharedStudies = (Array.isArray(p.studies) ? p.studies : []).filter((s) => s.visibility !== "private");
  const studiesHtml = sharedStudies.map((s) => `
    <div class="pt-study">
      <img src="assets/img/twin_after.webp" alt="" loading="lazy">
      <div>
        <b>${esc(T9(s.title))}</b>
        <span class="mono">${esc(s.finding || "")}</span>
        <span class="mono pt-date">${esc(s.date)} · ${esc(L("std.kind.recon"))}</span>
      </div>
    </div>`).join("");
  pv.innerHTML = `
  <div class="pt-head">
    <div class="plate">${esc(initials)}</div>
    <div>
      <h1>${esc(L("pt.hello").replace("{n}", p.name))}</h1>
      <span class="mono">${esc(p.username)} · ${esc(L("pt.k"))}</span>
    </div>
    <div class="right"><button type="button" class="btn btn-ghost btn-sm" id="pt-logout">${esc(L("pt.logout"))}</button></div>
  </div>
  <div class="pt-grid">
    <div class="pt-card"><h5>${esc(L("pt.cond"))}</h5>
      <p class="big">${esc(L(CONDITIONS[p.cond].i18n))} · ${esc(L(CONDITIONS[p.cond].stageI18n + p.stage))}</p>
      <p class="sub mono">${esc(L("pt.since"))} ${esc(p.lastVisit)}</p>
      <div class="pr-chips" style="margin-top:10px">${flags}</div>
    </div>
    <div class="pt-card"><h5>${esc(L("pt.next"))}</h5>
      <p class="big mono">${esc(p.nextVisit)}</p>
      <p class="sub"><span class="nv ${nvClass(d)}">${esc(daysLabel(d))}</span></p>
    </div>
    <div class="pt-card"><h5>${esc(L("pt.nut"))}</h5>${nut || `<p class="sub">${esc(L("pt.plan.none"))}</p>`}</div>
    <div class="pt-card"><h5>${esc(L("pt.sleep"))}</h5>${slp || `<p class="sub">${esc(L("pt.plan.none"))}</p>`}</div>
    <div class="pt-card full"><h5>${esc(L("pt.studies"))}</h5>
      ${studiesHtml || `<p class="sub">${esc(L("pt.studies.none"))}</p>`}
      <p class="sub" style="margin-top:10px">${esc(L("pt.studies.note"))}</p></div>
    <div class="pt-card full"><h5>${esc(L("pt.notes"))}</h5>
      <p class="sub" style="font-size:13.5px;color:var(--navy-ink)">${esc(T9(p.notes)) || esc(L("pt.note.none"))}</p></div>
  </div>
  <p class="pt-dis">${esc(L("pt.dis"))}</p>`;
  $("#pt-logout").addEventListener("click", logout);
}

/* ---------- templates & sources view ---------- */
function renderTemplates(){
  const nlines = (tpl) => ["target","protein","meals","restrict","encourage","avoid","note"]
    .map((k) => T9(tpl[k]) ? `<div class="tpl-line"><b>${esc(L("plan." + k))}</b><span>${esc(T9(tpl[k]))}</span></div>` : "").join("");
  const cards = Object.keys(NUTRITION_TEMPLATES).map((c, i) => `
    <div class="tpl-card"><h4>${esc(L(CONDITIONS[c].i18n))}<span class="mono">TPL·${String(i + 1).padStart(2, "0")}</span></h4>${nlines(NUTRITION_TEMPLATES[c])}</div>`).join("");
  const sleepLines = [["hours","slp.hours"],["bed","slp.bed"],["wake","slp.wake"],["nap","slp.nap"],["rules","slp.rules"]]
    .map(([k, lab]) => `<div class="tpl-line"><b>${esc(L(lab))}</b><span>${esc(T9(SLEEP_TEMPLATE[k]))}</span></div>`).join("")
    + Object.keys(CONDITION_SLEEP_NOTES).map((c) =>
      T9(CONDITION_SLEEP_NOTES[c]) ? `<div class="tpl-line"><b>${esc(L(CONDITIONS[c].i18n))}</b><span>${esc(T9(CONDITION_SLEEP_NOTES[c]))}</span></div>` : "").join("");
  const srcs = SOURCES.map((s) => `<div class="src-card"><h6>${esc(T9(s.t))}</h6><p>${esc(T9(s.d))}</p><p class="mono">${esc(s.m)}</p></div>`).join("");
  $("#view-templates").innerHTML = `
  <span class="doc-k">${esc(L("tpl.k"))}</span>
  <h2 class="doc-h">${esc(L("tpl.h"))}</h2>
  <p class="doc-sub">${esc(L("tpl.sub"))}</p>
  <p class="doc-k" style="margin-bottom:12px">${esc(L("tpl.nut.h"))}</p>
  <div class="tpl-grid">${cards}</div>
  <p class="doc-k" style="margin-bottom:12px">${esc(L("tpl.sleep.h"))}</p>
  <div class="tpl-grid"><div class="tpl-card"><h4>${esc(L("tpl.sleep.name"))}<span class="mono">SLEEP·01</span></h4>${sleepLines}</div></div>
  <p class="doc-k" style="margin:26px 0 12px">${esc(L("tpl.src.h"))}</p>
  ${srcs}`;
}

/* ---------- toast & clipboard ---------- */
let toastTimer = null;
function toast(msg){
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
}
function copyText(txt){
  const done = () => toast(L("acc.copied"));
  const fallback = () => {
    const ta = document.createElement("textarea");
    ta.value = txt; document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); }catch(e){}
    document.body.removeChild(ta); done();
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback);
  else fallback();
}

/* ---------- global event delegation ---------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.getAttribute("data-act");
  const id = el.getAttribute("data-id");
  const p = UI.drawerId ? byId(UI.drawerId) : null;
  if (act === "open"){ openDrawer(id); }
  else if (act === "close"){ closeDrawer(); }
  else if (act === "tab"){ UI.tab = el.getAttribute("data-tab"); renderDrawer(); }
  else if (act === "up" || act === "down"){ movePatient(id, act); }
  else if (act === "order-toggle"){ toggleOrder(); }
  else if (act === "apply-tpl" && p){ applyTemplate(p); }
  else if (act === "save" && p){
    if (UI.tab === "file") saveFile(p);
    else if (UI.tab === "plan") savePlan(p);
    else if (UI.tab === "acc") saveAcc(p);
  }
  else if (act === "regen"){ $("#acc-pass").value = genPassword(); toast(L("t.pwd")); }
  else if (act === "copy"){ copyText(el.getAttribute("data-copy") === "user" ? $("#acc-user").value : $("#acc-pass").value); }
  else if (act === "new-cancel"){ closeNew(); }
  else if (act === "std-move" && p){ moveStudy(p, el.getAttribute("data-sid")); }
  else if (act === "std-del" && p){ deleteStudy(p, el.getAttribute("data-sid")); }
  else if (act === "new-gen-user"){ $("#new-user").value = genUsername("", S.seq); }
  else if (act === "new-gen-pass"){ $("#new-pass").value = genPassword(); }
  else if (act === "new-copy-pass"){ copyText($("#new-pass").value); }
  else if (act === "new-create"){ createNew(); }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "new-cond") renderNewStage();
  else if (e.target.id === "pf-cond"){
    $("#pf-stage").innerHTML = stageOptions(e.target.value, CONDITIONS[e.target.value].stages[0]);
  }
});

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  S = loadState();
  saveState();   /* persist immediately so the imaging viewer can find patients */
  try{ const raw = sessionStorage.getItem(LS_SESS); if (raw) sess = JSON.parse(raw); }catch(e){}
  if (sess && sess.role === "patient" && !byId(sess.id)) sess = null;
  $$(".lang-toggle").forEach((b) => b.addEventListener("click", () =>
    applyDocLang(document.documentElement.lang === "ar" ? "en" : "ar")));
  $$(".login-tabs button").forEach((b) => b.addEventListener("click", () => setLoginRole(b.getAttribute("data-role"))));
  const qDoc = $("#btn-quick-doctor");
  if (qDoc) {
    qDoc.addEventListener("click", () => {
      setLoginRole("doctor");
      $("#login-user").value = "ahmed.tarek@hepatotwin.com";
      $("#login-pass").value = "doctor123";
      tryLogin("ahmed.tarek@hepatotwin.com", "doctor123");
    });
  }
  const qPat = $("#btn-quick-patient");
  if (qPat) {
    qPat.addEventListener("click", () => {
      setLoginRole("patient");
      $("#login-user").value = "ht.mahmoud";
      $("#login-pass").value = "patient123";
      tryLogin("ht.mahmoud", "patient123");
    });
  }
  $("#login-form").addEventListener("submit", (e) => {
    e.preventDefault(); tryLogin($("#login-user").value, $("#login-pass").value);
  });
  $$(".doc-nav button").forEach((b) => b.addEventListener("click", () => { UI.view = b.getAttribute("data-view"); renderView(); }));
  $("#btn-add").addEventListener("click", openNew);
  $("#btn-reset").addEventListener("click", () => {
    S = { patients: seedPatients(), seq: 100, manual: false, order: null };
    saveState(); closeDrawer(true); closeNew(); toast(L("t.reset")); renderAll();
  });
  $("#btn-logout").addEventListener("click", logout);
  $("#drawer-mask").addEventListener("click", () => closeDrawer());
  $("#modal-mask").addEventListener("click", closeNew);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape"){
      if (!$("#modal-new").hidden) closeNew();
      else if (!$("#drawer").hidden) closeDrawer();
    }
  });
  let saved = null;
  try{ saved = localStorage.getItem("hepatotwin.lang"); }catch(e){}
  if (saved === "en") applyDocLang("en"); else renderAll();
  if (sess && sess.role === "doctor") enterApp();
  else if (sess && sess.role === "patient") renderPortal();
  else showLogin();
});
