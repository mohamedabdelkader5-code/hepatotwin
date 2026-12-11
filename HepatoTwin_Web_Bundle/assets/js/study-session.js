"use strict";
/* ============================================================
   HepatoTwin — Patient imaging session (index.html)
   Opened from the physician console via:
       index.html?patient=<id>
   Flow: the physician picks a patient in the console → this
   session bar appears on the reconstruction viewer → he runs
   the 3D reconstruction → on completion the ARCHIVE PROMPT
   asks: general file (patient sees it) or private file
   (physician only) → the study is written to the patient's
   record in the shared store → back to the console.
   Without ?patient the page behaves exactly as before (demo).
   ============================================================ */

(function(){
  const frame   = () => document.getElementById("reconstruction");
  const session = { patient: null, active: false, archived: false, lastFile: null };

  /* small local condition map — doctor-data.js is not loaded on this page */
  const COND_LABELS = {
    cirrhosis: {ar:"تشمع كبدي", en:"Cirrhosis"},
    masld:     {ar:"كبد دهني MASLD", en:"MASLD (fatty liver)"},
    hcv:       {ar:"فيروس سي", en:"Hepatitis C"},
    hbv:       {ar:"فيروس ب", en:"Hepatitis B"},
    hcc:       {ar:"ورم كبدي HCC", en:"Hepatocellular carcinoma"},
    aih:       {ar:"التهاب كبدي مناعي", en:"Autoimmune hepatitis"}
  };

  const t = (k) => (typeof I18N !== "undefined" && I18N[k])
    ? I18N[k][(document.documentElement.lang === "en") ? "en" : "ar"] : "";

  function barHTML(p){
    const lang = (document.documentElement.lang === "en") ? "en" : "ar";
    const cond = (COND_LABELS[p.cond] && COND_LABELS[p.cond][lang]) || p.cond;
    return `
    <div class="img-session" id="img-session">
      <span class="img-session-plate mono">${escI(p.name.trim().split(/\s+/).slice(0,2).map((w) => w[0]).join(""))}</span>
      <div class="img-session-info">
        <b>${escI(p.name)}</b>
        <span class="mono">${escI(String(p.id).toUpperCase())} · ${escI(cond)}</span>
      </div>
      <span class="img-session-tag mono">${t("imgsession.tag")}</span>
      <button type="button" class="img-session-exit" id="img-session-exit" title="${escI(t("imgsession.exit"))}">✕</button>
    </div>`;
  }

  function panelHTML(){
    return `
    <div class="img-archive" id="img-archive" hidden>
      <div class="img-archive-q">
        <b>${t("imgsession.ask")}</b>
        <p>${t("imgsession.ask.sub")}</p>
      </div>
      <div class="img-archive-opts">
        <button type="button" class="img-opt shared" data-file="shared">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
          <b>${t("imgsession.to.shared")}</b>
          <span>${t("imgsession.to.shared.sub")}</span>
        </button>
        <button type="button" class="img-opt private" data-file="private">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
          <b>${t("imgsession.to.private")}</b>
          <span>${t("imgsession.to.private.sub")}</span>
        </button>
      </div>
    </div>`;
  }

  function escI(v){
    return String(v == null ? "" : v).replace(/[&<>"']/g, (c) =>
      ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }

  function renderSessionBar(){
    const p = session.patient;
    const host = document.getElementById("img-session");
    if (!p || !host) return;
    host.outerHTML = barHTML(p);
    wireExit();
    applyScanLabel(p);
    applyNote(true);
  }

  function applyScanLabel(p){
    const bar = document.querySelector(".recon-bar > span:not(.recon-status):not(.dots)");
    if (bar) bar.textContent = "SCAN · " + String(p.id).toUpperCase() + " · RECONSTRUCTION VIEWER";
  }

  function applyNote(on){
    const note = document.querySelector(".recon-note");
    if (!note) return;
    if (on){ note.textContent = t("imgsession.note"); }
    else {
      /* restore the standard demo note */
      const k = note.getAttribute("data-i18n");
      note.textContent = (typeof I18N !== "undefined" && I18N[k])
        ? I18N[k][(document.documentElement.lang === "en") ? "en" : "ar"] : note.textContent;
    }
  }

  function wireExit(){
    const btn = document.getElementById("img-session-exit");
    if (btn) btn.addEventListener("click", endSession);
  }

  function showPanel(state){
    const panel = document.getElementById("img-archive");
    if (!panel) return;
    if (state === "ask"){
      panel.hidden = false;
      panel.innerHTML = `
        <div class="img-archive-q">
          <b>${t("imgsession.ask")}</b>
          <p>${t("imgsession.ask.sub")}</p>
        </div>
        <div class="img-archive-opts">
          <button type="button" class="img-opt shared" data-file="shared">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            <b>${t("imgsession.to.shared")}</b>
            <span>${t("imgsession.to.shared.sub")}</span>
          </button>
          <button type="button" class="img-opt private" data-file="private">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
            <b>${t("imgsession.to.private")}</b>
            <span>${t("imgsession.to.private.sub")}</span>
          </button>
        </div>`;
      panel.querySelectorAll(".img-opt").forEach((b) => b.addEventListener("click", () => archive(b.getAttribute("data-file"))));
    } else if (state === "hidden"){
      panel.hidden = true;
    }
    /* archived state handled inside archive() */
  }

  function archive(file){
    const p = session.patient;
    if (!p) return;
    session.lastFile = file;
    const ok = StudyStore.archive(p.id, {
      date: new Date().toISOString().slice(0, 10),
      visibility: file,
      title: { ar: t("imgsession.study.title.ar"), en: t("imgsession.study.title.en") },
      finding: "FOCAL LESION · SEG VIII · 14.2 MM"
    });
    session.archived = true;
    const panel = document.getElementById("img-archive");
    if (panel){
      panel.hidden = false;
      panel.innerHTML = `
        <div class="img-archive-done ${ok ? "" : "warn"}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
          <b>${ok ? t(file === "private" ? "imgsession.done.private" : "imgsession.done.shared") : t("imgsession.fail")}</b>
          <a class="img-back" href="doctor.html">${t("imgsession.return")}</a>
        </div>`;
    }
  }

  function startSession(p){
    session.patient = p;
    session.active = true;
    session.archived = false;
    const f = frame();
    if (!f) return;
    /* session bar — inserted just above the viewer chrome */
    const rbar = f.querySelector(".recon-bar");
    if (rbar) rbar.insertAdjacentHTML("beforebegin", barHTML(p));
    /* archive panel — inserted right after the viewer, before the foot */
    const viewer = f.querySelector(".recon-viewer");
    if (viewer) viewer.insertAdjacentHTML("afterend", panelHTML());
    wireExit();
    applyScanLabel(p);
    applyNote(true);
  }

  function endSession(){
    session.patient = null;
    session.active = false;
    session.archived = false;
    const bar = document.getElementById("img-session");
    if (bar) bar.remove();
    const panel = document.getElementById("img-archive");
    if (panel) panel.remove();
    const barLabel = document.querySelector(".recon-bar > span:not(.recon-status):not(.dots)");
    if (barLabel) barLabel.textContent = "SCAN A-17 · RECONSTRUCTION VIEWER";
    applyNote(false);
    try{
      const url = new URL(location.href);
      url.searchParams.delete("patient");
      history.replaceState(null, "", url.pathname);
    }catch(e){}
  }

  /* the reconstruction viewer announces its phase; the panel follows it */
  document.addEventListener("recon:phase", (e) => {
    if (!session.active) return;
    if (e.detail === "done" && !session.archived) showPanel("ask");
    else if (e.detail !== "done") { session.archived = false; showPanel("hidden"); }
  });

  /* language flip support — main.js calls window.studySessionRender() */
  window.studySessionRender = function(){
    if (!session.active) return;
    renderSessionBar();
    const panel = document.getElementById("img-archive");
    if (panel && !panel.hidden){
      if (session.archived && panel.querySelector(".img-archive-done")){
        /* re-render the done state in the new language */
        const done = panel.querySelector(".img-archive-done b");
        const wasPrivate = session.lastFile === "private";
        if (done) done.textContent = t(wasPrivate ? "imgsession.done.private" : "imgsession.done.shared");
        const back = panel.querySelector(".img-back");
        if (back) back.textContent = t("imgsession.return");
      } else if (panel.querySelector(".img-archive-q")){
        showPanel("ask");
      }
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    try{
      const id = new URLSearchParams(location.search).get("patient");
      if (!id) return;
      const p = StudyStore.getPatient(id);
      if (p) startSession(p);
    }catch(e){}
  });
})();
