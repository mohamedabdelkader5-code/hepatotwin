"use strict";
/* ============================================================
   HepatoTwin — Study store (shared localStorage access)
   Lets the imaging viewer (index.html patient session) read a
   patient record and archive finished reconstructions into one
   of the patient's TWO files:
     · GENERAL  (visibility "shared")  → patient sees it
     · PRIVATE  (visibility "private") → physician only
   Reads/writes the exact same key the physician console uses,
   so both sides stay in sync without any server.
   ============================================================ */

const HT_STORE_KEY = "hepatotwin.console.v1";

const StudyStore = {
  read(){
    try{
      const raw = localStorage.getItem(HT_STORE_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return (s && Array.isArray(s.patients)) ? s : null;
    }catch(e){ return null; }
  },
  write(state){
    try{ localStorage.setItem(HT_STORE_KEY, JSON.stringify(state)); return true; }
    catch(e){ return false; }
  },
  getPatient(id){
    const s = this.read();
    if (!s) return null;
    return s.patients.find((p) => p.id === id) || null;
  },
  /* archive a finished reconstruction into one of the two files */
  archive(patientId, study){
    const s = this.read();
    if (!s) return false;
    const p = s.patients.find((x) => x.id === patientId);
    if (!p) return false;
    if (!Array.isArray(p.studies)) p.studies = [];
    p.studies.push(Object.assign({ id: "s" + Date.now().toString(36), kind: "recon" }, study));
    return this.write(s);
  }
};
window.StudyStore = StudyStore;
