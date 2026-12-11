import os

def create_pictorial_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1150 820" width="1150" height="820" style="background:#FFFFFF; font-family: 'Segoe UI', Arial, Helvetica, sans-serif;">
  <defs>
    <filter id="drop-shadow" x="-8%" y="-8%" width="116%" height="116%">
      <feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="#000000" flood-opacity="0.12"/>
    </filter>
    <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1E293B"/>
    </marker>
    <marker id="arrow-dashed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569"/>
    </marker>
  </defs>

  <!-- ================= LEFT BOX: CLIENT SIDE ================= -->
  <rect x="70" y="90" width="280" height="580" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>
  <text x="210" y="65" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">Client side</text>

  <!-- Physician (Doctor) -->
  <g transform="translate(90, 140)">
    <!-- Avatar Circle -->
    <circle cx="28" cy="28" r="28" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
    <!-- Doctor Icon -->
    <circle cx="28" cy="20" r="10" fill="#0284C7"/>
    <path d="M 12 46 C 12 36 20 33 28 33 C 36 33 44 36 44 46 Z" fill="#0369A1"/>
    <rect x="25" y="38" width="6" height="12" fill="#FFFFFF"/>
    <rect x="22" y="41" width="12" height="6" fill="#FFFFFF"/>
    <text x="28" y="72" font-size="12" font-weight="bold" fill="#0F172A" text-anchor="middle">PHYSICIAN</text>
  </g>

  <!-- Physician Portal Screen -->
  <g transform="translate(235, 140)">
    <!-- Monitor Base & Stand -->
    <rect x="26" y="52" width="16" height="10" fill="#64748B"/>
    <rect x="18" y="62" width="32" height="4" rx="2" fill="#475569"/>
    <!-- Screen -->
    <rect x="0" y="0" width="68" height="52" rx="4" fill="#0F172A" stroke="#334155" stroke-width="2"/>
    <rect x="4" y="4" width="60" height="44" rx="2" fill="#0284C7"/>
    <!-- Window UI details -->
    <rect x="8" y="8" width="52" height="8" fill="#0369A1"/>
    <circle cx="12" cy="12" r="2" fill="#F87171"/>
    <circle cx="18" cy="12" r="2" fill="#FBBF24"/>
    <circle cx="24" cy="12" r="2" fill="#34D399"/>
    <!-- 3D Liver Wireframe shape -->
    <ellipse cx="34" cy="30" rx="14" ry="10" fill="#38BDF8" opacity="0.8"/>
    <text x="34" y="82" font-size="11" font-weight="bold" fill="#0F172A" text-anchor="middle">Physician Workstation</text>
    <text x="34" y="96" font-size="10" fill="#475569" text-anchor="middle">&amp; 3D Twin Console</text>
  </g>

  <!-- Patient -->
  <g transform="translate(90, 480)">
    <circle cx="28" cy="28" r="28" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
    <!-- Patient Icon -->
    <circle cx="28" cy="20" r="10" fill="#10B981"/>
    <path d="M 12 46 C 12 36 20 33 28 33 C 36 33 44 36 44 46 Z" fill="#059669"/>
    <text x="28" y="72" font-size="12" font-weight="bold" fill="#0F172A" text-anchor="middle">PATIENT</text>
  </g>

  <!-- Patient Portal Screen -->
  <g transform="translate(235, 480)">
    <!-- Monitor Base & Stand -->
    <rect x="26" y="52" width="16" height="10" fill="#64748B"/>
    <rect x="18" y="62" width="32" height="4" rx="2" fill="#475569"/>
    <!-- Screen -->
    <rect x="0" y="0" width="68" height="52" rx="4" fill="#0F172A" stroke="#334155" stroke-width="2"/>
    <rect x="4" y="4" width="60" height="44" rx="2" fill="#10B981"/>
    <!-- Charts inside screen -->
    <rect x="12" y="26" width="8" height="16" fill="#FFFFFF"/>
    <rect x="24" y="18" width="8" height="24" fill="#FFFFFF"/>
    <rect x="36" y="22" width="8" height="20" fill="#FFFFFF"/>
    <rect x="48" y="14" width="8" height="28" fill="#FFFFFF"/>
    <text x="34" y="82" font-size="11" font-weight="bold" fill="#0F172A" text-anchor="middle">Patient Health</text>
    <text x="34" y="96" font-size="10" fill="#475569" text-anchor="middle">Portal &amp; Care View</text>
  </g>

  <!-- Arrows in Client Side -->
  <path d="M 148 168 L 225 168" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="186" y="160" font-size="10" fill="#1E293B" text-anchor="middle">Access</text>

  <path d="M 148 508 L 225 508" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="186" y="500" font-size="10" fill="#1E293B" text-anchor="middle">Access</text>


  <!-- ================= CENTER: SERVER ================= -->
  <g transform="translate(425, 240)" filter="url(#drop-shadow)">
    <!-- 3D Isometric Server Chassis -->
    <!-- Top Face -->
    <polygon points="55,0 110,25 55,50 0,25" fill="#94A3B8" stroke="#334155" stroke-width="1.5"/>
    <!-- Left Face -->
    <polygon points="0,25 55,50 55,145 0,120" fill="#64748B" stroke="#334155" stroke-width="1.5"/>
    <!-- Right Face -->
    <polygon points="55,50 110,25 110,120 55,145" fill="#475569" stroke="#334155" stroke-width="1.5"/>
    <!-- Server Drive Bays Lines -->
    <line x1="12" y1="55" x2="43" y2="69" stroke="#E2E8F0" stroke-width="2"/>
    <circle cx="48" cy="71" r="2" fill="#38BDF8"/>
    <line x1="12" y1="75" x2="43" y2="89" stroke="#E2E8F0" stroke-width="2"/>
    <circle cx="48" cy="91" r="2" fill="#34D399"/>
    <line x1="12" y1="95" x2="43" y2="109" stroke="#E2E8F0" stroke-width="2"/>
    <circle cx="48" cy="111" r="2" fill="#38BDF8"/>
    <!-- Label -->
    <text x="55" y="-12" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">Server</text>
    <text x="55" y="165" font-size="10" font-weight="bold" fill="#475569" text-anchor="middle">(Vercel API &amp; Gateway)</text>
  </g>


  <!-- ================= RIGHT BOX: SERVER SIDE ================= -->
  <rect x="630" y="90" width="460" height="580" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>
  <text x="860" y="65" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">Server Side</text>

  <!-- 1. AI & Twin Engine (Top Right) -->
  <g transform="translate(930, 115)">
    <!-- Brain / AI Camera Icon -->
    <rect x="0" y="0" width="70" height="50" rx="8" fill="#F3E8FF" stroke="#9333EA" stroke-width="2"/>
    <circle cx="35" cy="25" r="16" fill="#9333EA"/>
    <circle cx="35" cy="25" r="8" fill="#F3E8FF"/>
    <circle cx="35" cy="25" r="4" fill="#9333EA"/>
    <!-- Lens glare -->
    <circle cx="38" cy="22" r="2" fill="#FFFFFF"/>
    <!-- Stand -->
    <rect x="30" y="50" width="10" height="12" fill="#7E22CE"/>
    <rect x="20" y="62" width="30" height="4" rx="2" fill="#6B21A8"/>
    <text x="35" y="82" font-size="11" font-weight="bold" fill="#0F172A" text-anchor="middle">Dual-Goal AI</text>
    <text x="35" y="95" font-size="10" fill="#475569" text-anchor="middle">&amp; 3D Engine</text>
  </g>

  <!-- 2. Decision Engine (Middle Right) -->
  <g transform="translate(930, 310)">
    <!-- Crossroad / Decision Sign Icon -->
    <!-- Pole -->
    <rect x="32" y="0" width="6" height="60" fill="#64748B"/>
    <!-- Green Sign Right -->
    <path d="M 35 8 L 65 8 L 75 18 L 65 28 L 35 28 Z" fill="#22C55E"/>
    <!-- Checkmark -->
    <path d="M 48 18 L 53 23 L 62 14" stroke="#FFFFFF" stroke-width="2.5" fill="none"/>
    <!-- Red Sign Left -->
    <path d="M 35 32 L 5 32 L -5 42 L 5 52 L 35 52 Z" fill="#EF4444"/>
    <!-- X Mark -->
    <path d="M 10 37 L 20 47 M 20 37 L 10 47" stroke="#FFFFFF" stroke-width="2.5" fill="none"/>
    <text x="35" y="78" font-size="11" font-weight="bold" fill="#0F172A" text-anchor="middle">Decision Engine</text>
    <text x="35" y="91" font-size="10" fill="#475569" text-anchor="middle">(Guidelines &amp; Fibrosis)</text>
  </g>

  <!-- 3. Results Storage (Database 1) -->
  <g transform="translate(770, 290)">
    <!-- 3D Cylinder -->
    <ellipse cx="30" cy="12" rx="26" ry="10" fill="#38BDF8" stroke="#0284C7" stroke-width="1.5"/>
    <path d="M 4 12 L 4 48 A 26 10 0 0 0 56 48 L 56 12 Z" fill="#0284C7" stroke="#0284C7" stroke-width="1.5"/>
    <ellipse cx="30" cy="24" rx="26" ry="8" fill="none" stroke="#E0F2FE" stroke-width="1.5"/>
    <ellipse cx="30" cy="36" rx="26" ry="8" fill="none" stroke="#E0F2FE" stroke-width="1.5"/>
    <ellipse cx="30" cy="48" rx="26" ry="10" fill="#0369A1" stroke="#0284C7" stroke-width="1.5"/>
    <text x="30" y="74" font-size="11" font-weight="bold" fill="#0F172A" text-anchor="middle">Results Storage</text>
    <text x="30" y="87" font-size="10" fill="#475569" text-anchor="middle">(MongoDB Atlas)</text>
  </g>

  <!-- 4. Result Notifier / Alert (Envelope) -->
  <g transform="translate(770, 420)">
    <!-- Envelope Body -->
    <rect x="5" y="15" width="50" height="34" rx="3" fill="#F59E0B" stroke="#D97706" stroke-width="1.5"/>
    <!-- Paper sticking out -->
    <rect x="12" y="2" width="36" height="24" rx="2" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="16" y1="8" x2="30" y2="8" stroke="#94A3B8" stroke-width="1.5"/>
    <line x1="16" y1="13" x2="40" y2="13" stroke="#94A3B8" stroke-width="1.5"/>
    <line x1="16" y1="18" x2="34" y2="18" stroke="#94A3B8" stroke-width="1.5"/>
    <!-- Fold flap -->
    <polygon points="5,15 30,32 55,15" fill="#FBBF24" stroke="#D97706" stroke-width="1.2"/>
    <!-- Red notification badge -->
    <circle cx="48" cy="8" r="8" fill="#EF4444"/>
    <text x="48" y="12" font-size="10" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1</text>
    <text x="30" y="66" font-size="11" font-weight="bold" fill="#0F172A" text-anchor="middle">Result Notifier</text>
    <text x="30" y="79" font-size="10" fill="#475569" text-anchor="middle">&amp; Clinical PDF</text>
  </g>

  <!-- 5. Exam Data Storage / Historical Records (Database 2) -->
  <g transform="translate(770, 550)">
    <!-- 3D Cylinder -->
    <ellipse cx="30" cy="12" rx="26" ry="10" fill="#38BDF8" stroke="#0284C7" stroke-width="1.5"/>
    <path d="M 4 12 L 4 48 A 26 10 0 0 0 56 48 L 56 12 Z" fill="#0284C7" stroke="#0284C7" stroke-width="1.5"/>
    <ellipse cx="30" cy="24" rx="26" ry="8" fill="none" stroke="#E0F2FE" stroke-width="1.5"/>
    <ellipse cx="30" cy="36" rx="26" ry="8" fill="none" stroke="#E0F2FE" stroke-width="1.5"/>
    <ellipse cx="30" cy="48" rx="26" ry="10" fill="#0369A1" stroke="#0284C7" stroke-width="1.5"/>
    <text x="30" y="74" font-size="11" font-weight="bold" fill="#0F172A" text-anchor="middle">Clinical Visits</text>
    <text x="30" y="87" font-size="10" fill="#475569" text-anchor="middle">&amp; Audit Records</text>
  </g>


  <!-- ================= CONNECTING ARROWS & LABELS ================= -->

  <!-- 1. Physician Portal <-> Server -->
  <path d="M 305 185 L 420 280" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="382" y="222" font-size="10" font-weight="bold" fill="#1E293B">Start/Submit Labs</text>

  <path d="M 425 265 L 310 170" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="365" y="202" font-size="10" font-weight="bold" fill="#1E293B">Priority &amp; Alerts</text>

  <!-- 2. Patient Portal -> Server -->
  <path d="M 305 520 L 450 395" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="345" y="450" font-size="10" font-weight="bold" fill="#1E293B">Patient Access / Sync</text>

  <!-- 3. Server <-> AI Engine -->
  <path d="M 540 280 L 920 155" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="730" y="200" font-size="10" font-weight="bold" fill="#1E293B" text-anchor="middle">Patient Stream / Lab Features</text>

  <!-- 4. AI Engine -> Decision Engine -->
  <path d="M 965 220 L 965 300" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="965" y="255" font-size="10" font-weight="bold" fill="#1E293B" text-anchor="middle">Predicted Risk</text>
  <text x="965" y="268" font-size="9" fill="#475569" text-anchor="middle">&amp; Morphometry</text>

  <!-- 5. Decision Engine -> Server -->
  <path d="M 925 350 L 540 330" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="740" y="332" font-size="10" font-weight="bold" fill="#1E293B" text-anchor="middle">Fibrosis Stage / Clinical Decisions</text>

  <!-- 6. Server -> Results Storage -->
  <path d="M 540 375 L 765 320" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="635" y="342" font-size="10" font-weight="bold" fill="#1E293B">Save Result</text>

  <!-- 7. Server -> Result Notifier (Dashed) -->
  <path d="M 515 400 L 515 450 L 765 450" stroke="#475569" stroke-width="1.8" stroke-dasharray="5,4" fill="none" marker-end="url(#arrow-dashed)"/>
  <text x="590" y="442" font-size="10" font-weight="bold" fill="#475569">Send Alert / PDF</text>

  <!-- 8. Result Notifier -> Physician Console -->
  <path d="M 765 470 L 270 470 L 270 245" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="440" y="464" font-size="10" font-weight="bold" fill="#1E293B" text-anchor="middle">Advisory Ready Notification &amp; Care Plan</text>

  <!-- 9. Server -> Exam Data Storage -->
  <path d="M 480 395 L 480 580 L 765 580" stroke="#1E293B" stroke-width="1.8" fill="none" marker-end="url(#arrow)"/>
  <text x="590" y="572" font-size="10" font-weight="bold" fill="#1E293B">Longitudinal Data I/O</text>


  <!-- ================= FIGURE CAPTION AT BOTTOM ================= -->
  <text x="575" y="745" font-family="'Times New Roman', Georgia, serif" font-size="17" font-style="italic" font-weight="bold" fill="#000000" text-anchor="middle">Figure 1 System architecture of proposed HepatoTwin platform</text>

</svg>'''

    with open("HepatoTwin_Pictorial_Architecture.svg", "w", encoding="utf-8") as f:
        f.write(svg)
    with open("docs/HepatoTwin_Pictorial_Architecture.svg", "w", encoding="utf-8") as f:
        f.write(svg)
    print("Generated HepatoTwin_Pictorial_Architecture.svg successfully!")

if __name__ == '__main__':
    create_pictorial_svg()
