import os

def generate_architecture_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2140 1200" width="2140" height="1200" style="background:#F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <defs>
    <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#0F172A" flood-opacity="0.08"/>
    </filter>
    <filter id="card-shadow" x="-3%" y="-3%" width="106%" height="106%">
      <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#0F172A" flood-opacity="0.06"/>
    </filter>
    <marker id="arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7"/>
    </marker>
    <marker id="arrow-purple" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#9333EA"/>
    </marker>
    <marker id="arrow-green" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="arrow-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706"/>
    </marker>
  </defs>

  <!-- HEADER -->
  <rect x="40" y="30" width="2040" height="85" rx="8" fill="#0F2338" stroke="#1C3854" stroke-width="2" filter="url(#shadow)"/>
  <text x="70" y="66" fill="#45AAA6" font-size="22" font-weight="bold">HepatoTwin <tspan fill="#FFFFFF" font-size="19" font-weight="500">— System Architecture &amp; Data Pipeline</tspan></text>
  <text x="70" y="93" fill="#94A3B8" font-size="13">AI-Powered Dual-Goal Clinical Decision Support &amp; 3D Liver Digital Twin Platform | Graduation Project 2026</text>

  <!-- BADGES -->
  <rect x="1360" y="52" width="160" height="38" rx="6" fill="#0284C7"/>
  <text x="1440" y="76" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">Frontend (Web &amp; 3D)</text>
  
  <rect x="1530" y="52" width="160" height="38" rx="6" fill="#0D9488"/>
  <text x="1610" y="76" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">Gateway &amp; Security</text>

  <rect x="1700" y="52" width="160" height="38" rx="6" fill="#9333EA"/>
  <text x="1780" y="76" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">AI Engine &amp; Services</text>

  <rect x="1870" y="52" width="160" height="38" rx="6" fill="#059669"/>
  <text x="1950" y="76" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">MongoDB Atlas Cloud</text>

  <!-- COL 1: PRESENTATION TIER -->
  <rect x="40" y="145" width="380" height="820" rx="8" fill="#F0F9FF" stroke="#0284C7" stroke-width="2"/>
  <rect x="40" y="145" width="380" height="44" rx="8" fill="#0284C7"/>
  <text x="230" y="173" fill="#FFFFFF" font-size="14" font-weight="bold" text-anchor="middle">1. Presentation Tier (Client Apps)</text>

  <!-- Col 1 Cards -->
  <g filter="url(#card-shadow)">
    <rect x="65" y="205" width="330" height="130" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
    <text x="80" y="230" fill="#0369A1" font-size="13" font-weight="bold">🩺 Physician Web Console</text>
    <text x="80" y="252" fill="#475569" font-size="11">• React / Vanilla JS Responsive Web App</text>
    <text x="80" y="272" fill="#475569" font-size="11">• Real-time Patient Roster &amp; Dynamic Filter</text>
    <text x="80" y="292" fill="#475569" font-size="11">• Automated Clinical Priority Ranking</text>
    <text x="80" y="312" fill="#475569" font-size="11">• Dual-File Archive &amp; Care Plan Generator</text>

    <rect x="65" y="355" width="330" height="130" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
    <text x="80" y="380" fill="#0369A1" font-size="13" font-weight="bold">🧬 3D WebGL Liver Twin Viewer</text>
    <text x="80" y="402" fill="#475569" font-size="11">• Three.js Anatomical Liver Morphology</text>
    <text x="80" y="422" fill="#475569" font-size="11">• Distinct Right/Left Lobes, IVC, Gallbladder</text>
    <text x="80" y="442" fill="#475569" font-size="11">• 360° Drag &amp; Zoom Orbital Rotation</text>
    <text x="80" y="462" fill="#475569" font-size="11">• Dynamic Fibrosis Stage Colorization (F0–F4)</text>

    <rect x="65" y="505" width="330" height="130" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
    <text x="80" y="530" fill="#0369A1" font-size="13" font-weight="bold">📊 Interactive Decision Simulator</text>
    <text x="80" y="552" fill="#475569" font-size="11">• Real-time Sliders for ALT, AST, Alb, Plt</text>
    <text x="80" y="572" fill="#475569" font-size="11">• Ultrasound Steatosis &amp; Diabetes Stratification</text>
    <text x="80" y="592" fill="#475569" font-size="11">• Live Gauges for MASLD &amp; Fibrosis Risk</text>
    <text x="80" y="612" fill="#475569" font-size="11">• Treatment Scenarios Testing (Plan A/B/C)</text>

    <rect x="65" y="655" width="330" height="130" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
    <text x="80" y="680" fill="#0369A1" font-size="13" font-weight="bold">👤 Patient Portal View</text>
    <text x="80" y="702" fill="#475569" font-size="11">• Read-only Patient-Facing Liver Twin</text>
    <text x="80" y="722" fill="#475569" font-size="11">• Nutrition &amp; Sleep Guidelines Display</text>
    <text x="80" y="742" fill="#475569" font-size="11">• General-file Shared Diagnostic Studies</text>
    <text x="80" y="762" fill="#475569" font-size="11">• Next Follow-up Appointment Countdown</text>

    <rect x="65" y="805" width="330" height="115" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
    <text x="80" y="830" fill="#0369A1" font-size="13" font-weight="bold">📱 Mobile &amp; Tablet Ready View</text>
    <text x="80" y="852" fill="#475569" font-size="11">• Fully responsive CSS Flex/Grid Layout</text>
    <text x="80" y="872" fill="#475569" font-size="11">• Touch-enabled 3D orbit manipulation</text>
    <text x="80" y="892" fill="#475569" font-size="11">• Zero app store install required (Instant Web)</text>
  </g>

  <!-- COL 2: GATEWAY & SECURITY TIER -->
  <rect x="450" y="145" width="380" height="820" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="2"/>
  <rect x="450" y="145" width="380" height="44" rx="8" fill="#0D9488"/>
  <text x="640" y="173" fill="#FFFFFF" font-size="14" font-weight="bold" text-anchor="middle">2. Gateway &amp; Security Tier</text>

  <!-- Col 2 Cards -->
  <g filter="url(#card-shadow)">
    <rect x="475" y="205" width="330" height="130" rx="6" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.5"/>
    <text x="490" y="230" fill="#0F766E" font-size="13" font-weight="bold">🌐 Edge Network &amp; Reverse Proxy</text>
    <text x="490" y="252" fill="#475569" font-size="11">• Vercel Edge Serverless Global Infrastructure</text>
    <text x="490" y="272" fill="#475569" font-size="11">• TLSv1.3 / HTTPS Encryption End-to-End</text>
    <text x="490" y="292" fill="#475569" font-size="11">• Edge Caching &amp; Clean Rewrite Routing</text>
    <text x="490" y="312" fill="#475569" font-size="11">• Static Assets Compression (Brotli/Gzip)</text>

    <rect x="475" y="355" width="330" height="130" rx="6" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.5"/>
    <text x="490" y="380" fill="#0F766E" font-size="13" font-weight="bold">🔐 Auth &amp; Session Guard</text>
    <text x="490" y="402" fill="#475569" font-size="11">• Role-Based Access Control (Doctor vs Patient)</text>
    <text x="490" y="422" fill="#475569" font-size="11">• Dual Token Storage: SessionStorage &amp; Local</text>
    <text x="490" y="442" fill="#475569" font-size="11">• Asynchronous Auth Verification (/api/login)</text>
    <text x="490" y="462" fill="#475569" font-size="11">• Protected Route Interceptors &amp; Redirects</text>

    <rect x="475" y="505" width="330" height="130" rx="6" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.5"/>
    <text x="490" y="530" fill="#0F766E" font-size="13" font-weight="bold">⚡ Serverless REST API Handlers</text>
    <text x="490" y="552" fill="#475569" font-size="11">• Node.js CommonJS Cloud Functions</text>
    <text x="490" y="572" fill="#475569" font-size="11">• GET /api/patients (Retrieve roster)</text>
    <text x="490" y="592" fill="#475569" font-size="11">• POST /api/patients (Create new patient)</text>
    <text x="490" y="612" fill="#475569" font-size="11">• PUT /api/patients (Upsert &amp; Sync state)</text>

    <rect x="475" y="655" width="330" height="130" rx="6" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.5"/>
    <text x="490" y="680" fill="#0F766E" font-size="13" font-weight="bold">🛡️ Security &amp; Audit Interceptor</text>
    <text x="490" y="702" fill="#475569" font-size="11">• Client IP Address &amp; User-Agent Extraction</text>
    <text x="490" y="722" fill="#475569" font-size="11">• Granular Audit Trail Logging</text>
    <text x="490" y="742" fill="#475569" font-size="11">• Action Tagging: LOGIN, ADD_PATIENT, SYNC</text>
    <text x="490" y="762" fill="#475569" font-size="11">• Cross-Origin Resource Sharing (CORS) Control</text>

    <rect x="475" y="805" width="330" height="115" rx="6" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.5"/>
    <text x="490" y="830" fill="#0F766E" font-size="13" font-weight="bold">🩺 Clinical Range Validator</text>
    <text x="490" y="852" fill="#475569" font-size="11">• Rejects impossible physiological lab values</text>
    <text x="490" y="872" fill="#475569" font-size="11">• Validates ALT, AST, Albumin, Platelet bounds</text>
    <text x="490" y="892" fill="#475569" font-size="11">• Prevents corrupted data reaching AI Models</text>
  </g>

  <!-- COL 3: APPLICATION & AI INTELLIGENCE TIER -->
  <rect x="860" y="145" width="740" height="820" rx="8" fill="#FAF5FF" stroke="#9333EA" stroke-width="2"/>
  <rect x="860" y="145" width="740" height="44" rx="8" fill="#9333EA"/>
  <text x="1230" y="173" fill="#FFFFFF" font-size="14" font-weight="bold" text-anchor="middle">3. Application &amp; AI Intelligence Tier</text>

  <!-- Col 3 Left Cards (Clinical Services) -->
  <g filter="url(#card-shadow)">
    <rect x="885" y="205" width="335" height="130" rx="6" fill="#FFFFFF" stroke="#9333EA" stroke-width="1.5"/>
    <text x="900" y="230" fill="#7E22CE" font-size="13" font-weight="bold">🏥 Clinical Core Services</text>
    <text x="900" y="252" fill="#475569" font-size="11">• Patient Medical Records &amp; State Manager</text>
    <text x="900" y="272" fill="#475569" font-size="11">• MELD Score Calculator (6.0 – 40.0)</text>
    <text x="900" y="292" fill="#475569" font-size="11">• Longitudinal Visit Follow-up Scheduling</text>
    <text x="900" y="312" fill="#475569" font-size="11">• Clinical Priority Category Formulation</text>

    <rect x="885" y="355" width="335" height="130" rx="6" fill="#FFFFFF" stroke="#9333EA" stroke-width="1.5"/>
    <text x="900" y="380" fill="#7E22CE" font-size="13" font-weight="bold">📄 OCR Lab Report Pipeline</text>
    <text x="900" y="402" fill="#475569" font-size="11">• Tesseract OCR Optical Character Extraction</text>
    <text x="900" y="422" fill="#475569" font-size="11">• Ingests scanned lab reports &amp; paperwork</text>
    <text x="900" y="442" fill="#475569" font-size="11">• Automated Regex Parsing for Liver Panels</text>
    <text x="900" y="462" fill="#475569" font-size="11">• ALT, AST, Bilirubin, Albumin, Platelets</text>

    <rect x="885" y="505" width="335" height="130" rx="6" fill="#FFFFFF" stroke="#9333EA" stroke-width="1.5"/>
    <text x="900" y="530" fill="#7E22CE" font-size="13" font-weight="bold">📋 Standard of Care Baselines</text>
    <text x="900" y="552" fill="#475569" font-size="11">• FIB-4 Index: (Age × AST) / (Plt × √ALT)</text>
    <text x="900" y="572" fill="#475569" font-size="11">• NFS: NAFLD Fibrosis Score Formulation</text>
    <text x="900" y="592" fill="#475569" font-size="11">• Benchmark Validation vs. Clinical Guidelines</text>
    <text x="900" y="612" fill="#475569" font-size="11">• EASL, AASLD, ALEH Guidelines Alignment</text>

    <rect x="885" y="655" width="335" height="130" rx="6" fill="#FFFFFF" stroke="#9333EA" stroke-width="1.5"/>
    <text x="900" y="680" fill="#7E22CE" font-size="13" font-weight="bold">📑 Advisory Report Generator</text>
    <text x="900" y="702" fill="#475569" font-size="11">• Compiles Dual-Goal AI Inference &amp; Labs</text>
    <text x="900" y="722" fill="#475569" font-size="11">• Generates Standardized Clinical PDF Report</text>
    <text x="900" y="742" fill="#475569" font-size="11">• Permanent Supervisory Legal Disclaimer</text>
    <text x="900" y="762" fill="#475569" font-size="11">• "Decision Support Only — Final Decision by MD"</text>

    <rect x="885" y="805" width="335" height="115" rx="6" fill="#FFFFFF" stroke="#9333EA" stroke-width="1.5"/>
    <text x="900" y="830" fill="#7E22CE" font-size="13" font-weight="bold">🥗 Lifestyle Care Formulator</text>
    <text x="900" y="852" fill="#475569" font-size="11">• Evidence-based MASLD/MASH Diet Templates</text>
    <text x="900" y="872" fill="#475569" font-size="11">• Caloric Target &amp; Protein Distribution Logic</text>
    <text x="900" y="892" fill="#475569" font-size="11">• Circadian Sleep Schedule &amp; Hygiene Rules</text>
  </g>

  <!-- Col 3 Right Cards (AI Engines) -->
  <g filter="url(#card-shadow)">
    <rect x="1240" y="205" width="340" height="130" rx="6" fill="#FFFFFF" stroke="#9333EA" stroke-width="1.5"/>
    <text x="1255" y="230" fill="#7E22CE" font-size="13" font-weight="bold">🧠 Dual-Goal AI Prediction Engine</text>
    <text x="1255" y="252" fill="#475569" font-size="11">• Pre-trained on NAHNAC Clinical Cohort</text>
    <text x="1255" y="272" fill="#475569" font-size="11">• Goal 1: MASLD Probability Estimation (0–100%)</text>
    <text x="1255" y="292" fill="#475569" font-size="11">• Goal 2: Fibrosis Progression Risk (F0–F4)</text>
    <text x="1255" y="312" fill="#475569" font-size="11">• Explicit Type 2 Diabetes High-Risk Weighting</text>

    <rect x="1240" y="355" width="340" height="130" rx="6" fill="#FFFFFF" stroke="#9333EA" stroke-width="1.5"/>
    <text x="1255" y="380" fill="#7E22CE" font-size="13" font-weight="bold">🔍 Explainable AI (XAI) Attribution</text>
    <text x="1255" y="402" fill="#475569" font-size="11">• SHAP / Feature Contribution Drivers:</text>
    <text x="1255" y="422" fill="#475569" font-size="11">  - Type 2 Diabetes Status (+32% Weight)</text>
    <text x="1255" y="442" fill="#475569" font-size="11">  - Ultrasound Steatosis Grade (+28% Weight)</text>
    <text x="1255" y="462" fill="#475569" font-size="11">  - Transaminase Enzymes ALT/AST (+22% Weight)</text>

    <rect x="1240" y="505" width="340" height="130" rx="6" fill="#FFFFFF" stroke="#9333EA" stroke-width="1.5"/>
    <text x="1255" y="530" fill="#7E22CE" font-size="13" font-weight="bold">🧬 Liver Digital Twin Generator</text>
    <text x="1255" y="552" fill="#475569" font-size="11">• Parametric Tissue Stiffness Synthesis (4.5–18 kPa)</text>
    <text x="1255" y="572" fill="#475569" font-size="11">• Liver Surface Nodularity Index (0.05 – 1.0)</text>
    <text x="1255" y="592" fill="#475569" font-size="11">• Organ Volume Mathematical Model (1,540 cm³)</text>
    <text x="1255" y="612" fill="#475569" font-size="11">• Radiograph Film-to-3D Reconstruction Pipeline</text>

    <rect x="1240" y="655" width="340" height="130" rx="6" fill="#FFFFFF" stroke="#9333EA" stroke-width="1.5"/>
    <text x="1255" y="680" fill="#7E22CE" font-size="13" font-weight="bold">🎯 Focal Lesion Spatial Mapping</text>
    <text x="1255" y="702" fill="#475569" font-size="11">• 3D Mapping onto Couinaud Liver Segments</text>
    <text x="1255" y="722" fill="#475569" font-size="11">• Focal Lesion Localization (Segment VIII, 14.2 mm)</text>
    <text x="1255" y="742" fill="#475569" font-size="11">• Interactive Visual Marker in WebGL Viewport</text>
    <text x="1255" y="762" fill="#475569" font-size="11">• Sub-capsular vs Deep Parenchymal Stratification</text>

    <rect x="1240" y="805" width="340" height="115" rx="6" fill="#FFFFFF" stroke="#9333EA" stroke-width="1.5"/>
    <text x="1255" y="830" fill="#7E22CE" font-size="13" font-weight="bold">📈 Longitudinal Prognosis Forecaster</text>
    <text x="1255" y="852" fill="#475569" font-size="11">• Simulates 5-year Risk Trajectory under Adherence</text>
    <text x="1255" y="872" fill="#475569" font-size="11">• Compares Good Adherence vs. Untreated Rate</text>
    <text x="1255" y="892" fill="#475569" font-size="11">• Visual Dynamic Risk Plateau Curves</text>
  </g>

  <!-- COL 4: DATA & CLOUD INFRASTRUCTURE TIER -->
  <rect x="1630" y="145" width="450" height="820" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
  <rect x="1630" y="145" width="450" height="44" rx="8" fill="#059669"/>
  <text x="1855" y="173" fill="#FFFFFF" font-size="14" font-weight="bold" text-anchor="middle">4. Data &amp; Cloud Infrastructure Tier</text>

  <!-- Col 4 Cards -->
  <g filter="url(#card-shadow)">
    <rect x="1655" y="205" width="395" height="130" rx="6" fill="#FFFFFF" stroke="#059669" stroke-width="1.5"/>
    <text x="1670" y="230" fill="#047857" font-size="13" font-weight="bold">🍃 MongoDB Atlas Cloud Cluster</text>
    <text x="1670" y="252" fill="#475569" font-size="11">• Dedicated Cloud Cluster: Cluster0 (qukm3ui)</text>
    <text x="1670" y="272" fill="#475569" font-size="11">• Multi-Region AWS / Oregon (us-west-2)</text>
    <text x="1670" y="292" fill="#475569" font-size="11">• Production Database: hepatotwin_prod</text>
    <text x="1670" y="312" fill="#475569" font-size="11">• Network Access: Active 0.0.0.0/0 IP Whitelist</text>

    <rect x="1655" y="355" width="395" height="130" rx="6" fill="#FFFFFF" stroke="#059669" stroke-width="1.5"/>
    <text x="1670" y="380" fill="#047857" font-size="13" font-weight="bold">📂 Production Collections Schema</text>
    <text x="1670" y="402" fill="#475569" font-size="11">• doctors : Credentials, Clinic 4B, Specialist Roles</text>
    <text x="1670" y="422" fill="#475569" font-size="11">• patients : Clinical Records, Labs, MRNs, Passwords</text>
    <text x="1670" y="442" fill="#475569" font-size="11">• clinical_visits : Chronological Follow-ups &amp; Stages</text>
    <text x="1670" y="462" fill="#475569" font-size="11">• access_logs : Live Audit Trail &amp; Timestamped Ops</text>

    <rect x="1655" y="505" width="395" height="130" rx="6" fill="#FFFFFF" stroke="#059669" stroke-width="1.5"/>
    <text x="1670" y="530" fill="#047857" font-size="13" font-weight="bold">☁️ Real-Time Bi-directional Sync</text>
    <text x="1670" y="552" fill="#475569" font-size="11">• Instant PUT Sync on Drawer Edit &amp; Save</text>
    <text x="1670" y="572" fill="#475569" font-size="11">• POST Creation on New Patient Wizard</text>
    <text x="1670" y="592" fill="#475569" font-size="11">• Immediate In-Memory &amp; LocalStorage Merge</text>
    <text x="1670" y="612" fill="#475569" font-size="11">• Dedicated One-Click Cloud Sync Button (☁️)</text>

    <rect x="1655" y="655" width="395" height="130" rx="6" fill="#FFFFFF" stroke="#059669" stroke-width="1.5"/>
    <text x="1670" y="680" fill="#047857" font-size="13" font-weight="bold">🛡️ Compliance &amp; Audit Trail Store</text>
    <text x="1670" y="702" fill="#475569" font-size="11">• Action Tagging: PATIENT_CREATED, UPDATED, LOGIN</text>
    <text x="1670" y="722" fill="#475569" font-size="11">• Client Forwarded-For IP Address Tracking</text>
    <text x="1670" y="742" fill="#475569" font-size="11">• Immutable Audit Records for Medical Review</text>
    <text x="1670" y="762" fill="#475569" font-size="11">• Tamper-evident Audit Trail Architecture</text>

    <rect x="1655" y="805" width="395" height="115" rx="6" fill="#FFFFFF" stroke="#059669" stroke-width="1.5"/>
    <text x="1670" y="830" fill="#047857" font-size="13" font-weight="bold">🗄️ Static Docs &amp; 3D Assets</text>
    <text x="1670" y="852" fill="#475569" font-size="11">• docs/ : Proposal v2.0, Architecture, Minutes</text>
    <text x="1670" y="872" fill="#475569" font-size="11">• High-resolution Twin Textures &amp; WebP Assets</text>
    <text x="1670" y="892" fill="#475569" font-size="11">• Dual-File Archived Diagnostic Studies Store</text>
  </g>

  <!-- ROW 5: OFFLINE MACHINE LEARNING PIPELINE -->
  <rect x="40" y="990" width="2040" height="160" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
  <rect x="40" y="990" width="2040" height="44" rx="8" fill="#D97706"/>
  <text x="1060" y="1018" fill="#FFFFFF" font-size="14" font-weight="bold" text-anchor="middle">5. Offline Machine Learning &amp; Lifecycle Pipeline</text>

  <g filter="url(#card-shadow)">
    <rect x="70" y="1045" width="460" height="85" rx="6" fill="#FFFFFF" stroke="#D97706" stroke-width="1.5"/>
    <text x="85" y="1070" fill="#B45309" font-size="12" font-weight="bold">📊 1. Dataset Curation</text>
    <text x="85" y="1092" fill="#475569" font-size="10.5">NAHNAC Population Data, Outlier Filtering,</text>
    <text x="85" y="1110" fill="#475569" font-size="10.5">Missing Value KNN Imputation, Standardization</text>

    <rect x="570" y="1045" width="460" height="85" rx="6" fill="#FFFFFF" stroke="#D97706" stroke-width="1.5"/>
    <text x="585" y="1070" fill="#B45309" font-size="12" font-weight="bold">⚡ 2. Model Training &amp; Cross-Validation</text>
    <text x="585" y="1092" fill="#475569" font-size="10.5">Multi-Task Dual-Output Regressor &amp; Classifier,</text>
    <text x="585" y="1110" fill="#475569" font-size="10.5">Feature Importance Extraction &amp; Hyperparameter Tuning</text>

    <rect x="1070" y="1045" width="460" height="85" rx="6" fill="#FFFFFF" stroke="#D97706" stroke-width="1.5"/>
    <text x="1085" y="1070" fill="#B45309" font-size="12" font-weight="bold">🎯 3. Clinical Baseline Benchmarking</text>
    <text x="1085" y="1092" fill="#475569" font-size="10.5">AUROC &amp; Brier Score Evaluation vs. Standard</text>
    <text x="1085" y="1110" fill="#475569" font-size="10.5">FIB-4 Index and NAFLD Fibrosis Score (NFS)</text>

    <rect x="1570" y="1045" width="480" height="85" rx="6" fill="#FFFFFF" stroke="#D97706" stroke-width="1.5"/>
    <text x="1585" y="1070" fill="#B45309" font-size="12" font-weight="bold">📦 4. Deterministic Weight Export</text>
    <text x="1585" y="1092" fill="#475569" font-size="10.5">Exported Pure-Math Coefficients for Instantaneous,</text>
    <text x="1585" y="1110" fill="#475569" font-size="10.5">Deterministic In-Browser Inference (Zero Network Lag)</text>
  </g>

  <!-- CONNECTING ARROWS -->
  <path d="M 395 270 L 475 270" stroke="#0284C7" stroke-width="2.5" fill="none" marker-end="url(#arrow-blue)"/>
  <path d="M 395 720 L 475 420" stroke="#0284C7" stroke-width="2" stroke-dasharray="4,4" fill="none" marker-end="url(#arrow-blue)"/>
  <path d="M 395 570 L 475 570" stroke="#0284C7" stroke-width="2.5" fill="none" marker-end="url(#arrow-blue)"/>

  <path d="M 805 570 L 885 270" stroke="#9333EA" stroke-width="2.5" fill="none" marker-end="url(#arrow-purple)"/>
  <path d="M 805 570 L 885 420" stroke="#9333EA" stroke-width="2" stroke-dasharray="4,4" fill="none" marker-end="url(#arrow-purple)"/>
  <path d="M 1220 270 L 1240 270" stroke="#9333EA" stroke-width="2.5" fill="none" marker-end="url(#arrow-purple)"/>
  <path d="M 1410 335 L 1410 505" stroke="#9333EA" stroke-width="2.5" fill="none" marker-end="url(#arrow-purple)"/>
  <path d="M 1052 335 L 1052 505" stroke="#9333EA" stroke-width="2.5" fill="none" marker-end="url(#arrow-purple)"/>

  <path d="M 1220 230 L 1655 240" stroke="#059669" stroke-width="2.5" fill="none" marker-end="url(#arrow-green)"/>
  <path d="M 1852 335 L 1852 355" stroke="#059669" stroke-width="2.5" fill="none" marker-end="url(#arrow-green)"/>
  <path d="M 805 720 L 1655 720" stroke="#059669" stroke-width="2.5" fill="none" marker-end="url(#arrow-green)"/>

  <!-- Row 5 arrows -->
  <path d="M 530 1087 L 570 1087" stroke="#D97706" stroke-width="2.5" fill="none" marker-end="url(#arrow-amber)"/>
  <path d="M 1030 1087 L 1070 1087" stroke="#D97706" stroke-width="2.5" fill="none" marker-end="url(#arrow-amber)"/>
  <path d="M 1530 1087 L 1570 1087" stroke="#D97706" stroke-width="2.5" fill="none" marker-end="url(#arrow-amber)"/>
  <path d="M 1810 1045 L 1410 335" stroke="#D97706" stroke-width="2" stroke-dasharray="5,5" fill="none" marker-end="url(#arrow-amber)"/>

</svg>'''
    
    with open("HepatoTwin_Architecture.svg", "w", encoding="utf-8") as f:
        f.write(svg)
    with open("docs/HepatoTwin_Architecture.svg", "w", encoding="utf-8") as f:
        f.write(svg)
    print("Generated HepatoTwin_Architecture.svg successfully!")

if __name__ == '__main__':
    generate_architecture_svg()
