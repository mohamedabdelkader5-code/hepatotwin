import xml.etree.ElementTree as ET
import os

def create_drawio_file(filename, diagram_name, diagram_id, width, height, root_elements_fn):
    mxfile = ET.Element('mxfile', {
        'host': 'app.diagrams.net',
        'modified': '2026-11-16T13:30:00.000Z',
        'agent': 'Mozilla/5.0 HepatoTwin Studio v2.0',
        'version': '24.7.5',
        'type': 'device'
    })
    diagram = ET.SubElement(mxfile, 'diagram', {
        'name': diagram_name,
        'id': diagram_id
    })
    model = ET.SubElement(diagram, 'mxGraphModel', {
        'dx': '1600',
        'dy': '1000',
        'grid': '1',
        'gridSize': '10',
        'guides': '1',
        'tooltips': '1',
        'connect': '1',
        'arrows': '1',
        'fold': '1',
        'page': '1',
        'pageScale': '1',
        'pageWidth': str(width),
        'pageHeight': str(height),
        'background': '#F8FAFC',
        'math': '0',
        'shadow': '0'
    })
    root = ET.SubElement(model, 'root')
    ET.SubElement(root, 'mxCell', {'id': '0'})
    ET.SubElement(root, 'mxCell', {'id': '1', 'parent': '0'})
    
    root_elements_fn(root)
    
    tree = ET.ElementTree(mxfile)
    ET.indent(tree, space="  ", level=0)
    tree.write(filename, encoding='utf-8', xml_declaration=True)
    print(f"Successfully generated {filename}")

def add_cell(root, id_val, value, style, x, y, w, h, parent='1', vertex='1', edge=None, source=None, target=None):
    attribs = {
        'id': str(id_val),
        'value': value,
        'style': style,
        'parent': str(parent)
    }
    if vertex:
        attribs['vertex'] = str(vertex)
    if edge:
        attribs['edge'] = str(edge)
    if source:
        attribs['source'] = str(source)
    if target:
        attribs['target'] = str(target)
        
    cell = ET.SubElement(root, 'mxCell', attribs)
    if x is not None and y is not None:
        ET.SubElement(cell, 'mxGeometry', {
            'x': str(x),
            'y': str(y),
            'width': str(w),
            'height': str(h),
            'as': 'geometry'
        })
    elif edge:
        ET.SubElement(cell, 'mxGeometry', {
            'relative': '1',
            'as': 'geometry'
        })
    return cell

def add_edge(root, id_val, value, source, target, style, exit_xy=None, entry_xy=None):
    st = style
    if exit_xy:
        st += f"exitX={exit_xy[0]};exitY={exit_xy[1]};exitDx=0;exitDy=0;"
    if entry_xy:
        st += f"entryX={entry_xy[0]};entryY={entry_xy[1]};entryDx=0;entryDy=0;"
    add_cell(root, id_val, value, st, None, None, None, None, parent='1', vertex=None, edge='1', source=source, target=target)


# ==============================================================================
# 1. ARCHITECTURE DIAGRAM (Fixed Font, Spacing, No Overlaps)
# ==============================================================================
def build_architecture(root):
    # Title Header Block
    header_style = "rounded=1;arcSize=6;fillColor=#0F2338;strokeColor=#1C3854;fontColor=#FFFFFF;html=1;align=left;spacingLeft=30;verticalAlign=middle;shadow=1;"
    title_text = (
        "<div style='font-size: 20px; font-weight: bold; color: #45AAA6; margin-bottom: 4px;'>"
        "HepatoTwin <span style='color: #FFFFFF; font-size: 18px;'>— System Architecture &amp; Data Pipeline</span>"
        "</div>"
        "<div style='font-size: 12px; color: #94A3B8;'>"
        "AI-Powered Dual-Goal Clinical Decision Support &amp; 3D Liver Digital Twin Platform | Graduation Project 2026"
        "</div>"
    )
    add_cell(root, 'title_block', title_text, header_style, 40, 30, 2040, 85)
    
    # Legend Badges
    leg_base = "rounded=1;fontColor=#FFFFFF;html=1;align=center;verticalAlign=middle;fontSize=11;fontStyle=1;shadow=1;"
    add_cell(root, 'leg_fe', "Frontend (Web &amp; 3D)", leg_base + "fillColor=#0284C7;strokeColor=#0369A1;", 1360, 52, 160, 38)
    add_cell(root, 'leg_gw', "Gateway &amp; Security", leg_base + "fillColor=#0D9488;strokeColor=#0F766E;", 1530, 52, 160, 38)
    add_cell(root, 'leg_be', "AI Engine &amp; Services", leg_base + "fillColor=#9333EA;strokeColor=#7E22CE;", 1700, 52, 160, 38)
    add_cell(root, 'leg_db', "MongoDB Atlas Cloud", leg_base + "fillColor=#059669;strokeColor=#047857;", 1870, 52, 160, 38)

    # 4 Main Column Containers
    tier_box_style = "swimlane;startSize=44;rounded=1;arcSize=4;fontStyle=1;fontSize=13;fontColor=#0F2338;align=center;shadow=0;collapsible=0;"
    
    # Col 1: Presentation (x=40, w=380)
    add_cell(root, 'tier_fe', "1. Presentation Tier (Client Applications)", tier_box_style + "fillColor=#F0F9FF;strokeColor=#0284C7;", 40, 145, 380, 820)
    
    # Col 2: Gateway & Security (x=450, w=380)
    add_cell(root, 'tier_gw', "2. Gateway &amp; Security Tier", tier_box_style + "fillColor=#F0FDFA;strokeColor=#0D9488;", 450, 145, 380, 820)
    
    # Col 3: AI Intelligence & Services (x=860, w=740)
    add_cell(root, 'tier_ai', "3. Application &amp; AI Intelligence Tier", tier_box_style + "fillColor=#FAF5FF;strokeColor=#9333EA;", 860, 145, 740, 820)
    
    # Col 4: Data & Cloud Infrastructure (x=1630, w=450)
    add_cell(root, 'tier_db', "4. Data &amp; Cloud Infrastructure Tier", tier_box_style + "fillColor=#ECFDF5;strokeColor=#059669;", 1630, 145, 450, 820)

    # Reusable Card Styles
    def card_style(border_color):
        return f"rounded=1;arcSize=6;fillColor=#FFFFFF;strokeColor={border_color};strokeWidth=1.5;html=1;shadow=1;spacing=12;align=left;verticalAlign=top;whiteSpace=wrap;overflow=hidden;fontSize=11;"

    # -----------------------------
    # COL 1 CARDS (Presentation)
    # -----------------------------
    c_fe = card_style("#0284C7")
    
    t_fe1 = (
        "<div style='font-size: 13px; font-weight: bold; color: #0369A1; margin-bottom: 5px;'>🩺 Physician Web Console</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• React / Vanilla JS Responsive Web App<br/>"
        "• Real-time Patient Roster &amp; Dynamic Filter<br/>"
        "• Automated Clinical Priority Ranking<br/>"
        "• Dual-File Archive &amp; Care Plan Generator"
        "</div>"
    )
    add_cell(root, 'fe_doc', t_fe1, c_fe, 65, 205, 330, 130)

    t_fe2 = (
        "<div style='font-size: 13px; font-weight: bold; color: #0369A1; margin-bottom: 5px;'>🧬 3D WebGL Liver Twin Viewer</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Three.js Anatomical Liver Morphology<br/>"
        "• Distinct Right/Left Lobes, IVC, Gallbladder<br/>"
        "• 360° Drag &amp; Zoom Orbital Rotation<br/>"
        "• Dynamic Fibrosis Stage Colorization (F0–F4)"
        "</div>"
    )
    add_cell(root, 'fe_3d', t_fe2, c_fe, 65, 355, 330, 130)

    t_fe3 = (
        "<div style='font-size: 13px; font-weight: bold; color: #0369A1; margin-bottom: 5px;'>📊 Interactive Decision Simulator</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Real-time Sliders for ALT, AST, Alb, Plt<br/>"
        "• Ultrasound Steatosis &amp; Diabetes Stratification<br/>"
        "• Live Gauges for MASLD &amp; Fibrosis Risk<br/>"
        "• Treatment Scenarios Testing (Plan A/B/C)"
        "</div>"
    )
    add_cell(root, 'fe_sim', t_fe3, c_fe, 65, 505, 330, 130)

    t_fe4 = (
        "<div style='font-size: 13px; font-weight: bold; color: #0369A1; margin-bottom: 5px;'>👤 Patient Portal View</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Read-only Patient-Facing Liver Twin<br/>"
        "• Nutrition &amp; Sleep Guidelines Display<br/>"
        "• General-file Shared Diagnostic Studies<br/>"
        "• Next Follow-up Appointment Countdown"
        "</div>"
    )
    add_cell(root, 'fe_pat', t_fe4, c_fe, 65, 655, 330, 130)

    t_fe5 = (
        "<div style='font-size: 13px; font-weight: bold; color: #0369A1; margin-bottom: 5px;'>📱 Mobile &amp; Tablet Ready View</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Fully responsive CSS Flex/Grid Layout<br/>"
        "• Touch-enabled 3D orbit manipulation<br/>"
        "• Zero app store install required (Instant Web)"
        "</div>"
    )
    add_cell(root, 'fe_mob', t_fe5, c_fe, 65, 805, 330, 115)

    # -----------------------------
    # COL 2 CARDS (Gateway & Security)
    # -----------------------------
    c_gw = card_style("#0D9488")
    
    t_gw1 = (
        "<div style='font-size: 13px; font-weight: bold; color: #0F766E; margin-bottom: 5px;'>🌐 Edge Network &amp; Reverse Proxy</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Vercel Edge Serverless Global Infrastructure<br/>"
        "• TLSv1.3 / HTTPS Encryption End-to-End<br/>"
        "• Edge Caching &amp; Clean Rewrite Routing<br/>"
        "• Static Assets &amp; HTML Compression (Brotli)"
        "</div>"
    )
    add_cell(root, 'gw_cdn', t_gw1, c_gw, 475, 205, 330, 130)

    t_gw2 = (
        "<div style='font-size: 13px; font-weight: bold; color: #0F766E; margin-bottom: 5px;'>🔐 Auth &amp; Session Guard</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Role-Based Access Control (Doctor vs Patient)<br/>"
        "• Dual Token Storage: SessionStorage &amp; Local<br/>"
        "• Asynchronous Auth Verification (<code>/api/login</code>)<br/>"
        "• Protected Route Interceptors &amp; Redirects"
        "</div>"
    )
    add_cell(root, 'gw_auth', t_gw2, c_gw, 475, 355, 330, 130)

    t_gw3 = (
        "<div style='font-size: 13px; font-weight: bold; color: #0F766E; margin-bottom: 5px;'>⚡ Serverless REST API Handlers</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Node.js CommonJS Cloud Functions<br/>"
        "• <code>GET /api/patients</code> (Retrieve roster)<br/>"
        "• <code>POST /api/patients</code> (Create new patient)<br/>"
        "• <code>PUT /api/patients</code> (Upsert &amp; Sync state)"
        "</div>"
    )
    add_cell(root, 'gw_api', t_gw3, c_gw, 475, 505, 330, 130)

    t_gw4 = (
        "<div style='font-size: 13px; font-weight: bold; color: #0F766E; margin-bottom: 5px;'>🛡️ Security &amp; Audit Interceptor</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Client IP Address &amp; User-Agent Extraction<br/>"
        "• Granular Audit Trail Logging (HIPAA Compliant)<br/>"
        "• Action Tagging: LOGIN, ADD_PATIENT, SYNC<br/>"
        "• Cross-Origin Resource Sharing (CORS) Control"
        "</div>"
    )
    add_cell(root, 'gw_audit', t_gw4, c_gw, 475, 655, 330, 130)

    t_gw5 = (
        "<div style='font-size: 13px; font-weight: bold; color: #0F766E; margin-bottom: 5px;'>🩺 Clinical Range Validator</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Rejects impossible physiological lab values<br/>"
        "• Validates ALT, AST, Albumin, Platelet bounds<br/>"
        "• Prevents corrupted data reaching AI Models"
        "</div>"
    )
    add_cell(root, 'gw_val', t_gw5, c_gw, 475, 805, 330, 115)

    # -----------------------------
    # COL 3 CARDS (AI Services - 2 Sub-Columns)
    # -----------------------------
    c_ai = card_style("#9333EA")
    
    # Sub-col A (Left: Services)
    t_ai1 = (
        "<div style='font-size: 13px; font-weight: bold; color: #7E22CE; margin-bottom: 5px;'>🏥 Clinical Core Services</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Patient Medical Records &amp; State Manager<br/>"
        "• MELD Score Calculator (6.0 – 40.0)<br/>"
        "• Longitudinal Visit Follow-up Scheduling<br/>"
        "• Clinical Priority Category Formulation"
        "</div>"
    )
    add_cell(root, 'srv_core', t_ai1, c_ai, 885, 205, 335, 130)

    t_ai2 = (
        "<div style='font-size: 13px; font-weight: bold; color: #7E22CE; margin-bottom: 5px;'>📄 OCR Lab Report Pipeline</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Tesseract OCR Optical Character Extraction<br/>"
        "• Ingests scanned lab reports &amp; paperwork<br/>"
        "• Automated Regex Parsing for Liver Panels:<br/>"
        "  ALT, AST, Total Bilirubin, Albumin, Platelets"
        "</div>"
    )
    add_cell(root, 'srv_ocr', t_ai2, c_ai, 885, 355, 335, 130)

    t_ai3 = (
        "<div style='font-size: 13px; font-weight: bold; color: #7E22CE; margin-bottom: 5px;'>📋 Standard of Care Baselines</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• <b>FIB-4 Index:</b> (Age × AST) / (Plt × √ALT)<br/>"
        "• <b>NFS:</b> NAFLD Fibrosis Score Formulation<br/>"
        "• Benchmark Validation vs. International<br/>"
        "  Clinical Guidelines (EASL, AASLD, ALEH)"
        "</div>"
    )
    add_cell(root, 'srv_base', t_ai3, c_ai, 885, 505, 335, 130)

    t_ai4 = (
        "<div style='font-size: 13px; font-weight: bold; color: #7E22CE; margin-bottom: 5px;'>📑 Advisory Report Generator</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Compiles Dual-Goal AI Inference &amp; Labs<br/>"
        "• Generates Standardized Clinical PDF Report<br/>"
        "• Permanent Supervisory Legal Disclaimer:<br/>"
        "  <i>Decision Support Only — Final Decision by Physician</i>"
        "</div>"
    )
    add_cell(root, 'srv_rep', t_ai4, c_ai, 885, 655, 335, 130)

    t_ai5 = (
        "<div style='font-size: 13px; font-weight: bold; color: #7E22CE; margin-bottom: 5px;'>🥗 Lifestyle Care Formulator</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Evidence-based MASLD/MASH Diet Templates<br/>"
        "• Caloric Target &amp; Protein Distribution Logic<br/>"
        "• Circadian Sleep Schedule &amp; Hygiene Rules"
        "</div>"
    )
    add_cell(root, 'srv_nut', t_ai5, c_ai, 885, 805, 335, 115)

    # Sub-col B (Right: AI & Twin Engine)
    t_ai6 = (
        "<div style='font-size: 13px; font-weight: bold; color: #7E22CE; margin-bottom: 5px;'>🧠 Dual-Goal AI Prediction Engine</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Pre-trained on NAHNAC Clinical Cohort<br/>"
        "• <b>Goal 1:</b> MASLD Probability Estimation (0–100%)<br/>"
        "• <b>Goal 2:</b> Fibrosis Progression Risk &amp; Stage (F0–F4)<br/>"
        "• Explicit Type 2 Diabetes High-Risk Weighting"
        "</div>"
    )
    add_cell(root, 'srv_ml', t_ai6, c_ai, 1240, 205, 340, 130)

    t_ai7 = (
        "<div style='font-size: 13px; font-weight: bold; color: #7E22CE; margin-bottom: 5px;'>🔍 Explainable AI (XAI) Attribution</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• SHAP / Feature Contribution Drivers:<br/>"
        "  - Type 2 Diabetes Status (+32% Weight)<br/>"
        "  - Ultrasound Steatosis Grade (+28% Weight)<br/>"
        "  - Transaminase Enzymes ALT/AST (+22% Weight)<br/>"
        "• Transparent, auditable clinical reasoning"
        "</div>"
    )
    add_cell(root, 'srv_xai', t_ai7, c_ai, 1240, 355, 340, 130)

    t_ai8 = (
        "<div style='font-size: 13px; font-weight: bold; color: #7E22CE; margin-bottom: 5px;'> Liver Digital Twin Generator</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Parametric Tissue Stiffness Synthesis (4.5–18 kPa)<br/>"
        "• Liver Surface Nodularity Index (0.05 – 1.0)<br/>"
        "• Organ Volume Mathematical Model (1,540 cm³)<br/>"
        "• Radiograph Film-to-3D Reconstruction Pipeline"
        "</div>"
    )
    add_cell(root, 'srv_twin', t_ai8, c_ai, 1240, 505, 340, 130)

    t_ai9 = (
        "<div style='font-size: 13px; font-weight: bold; color: #7E22CE; margin-bottom: 5px;'>🎯 Focal Lesion Spatial Mapping</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• 3D Coordinate Mapping onto Couinaud Liver Segments<br/>"
        "• Focal Lesion Localization (e.g. Segment VIII, 14.2 mm)<br/>"
        "• Interactive Visual Marker in WebGL Viewport"
        "</div>"
    )
    add_cell(root, 'srv_les', t_ai9, c_ai, 1240, 655, 340, 130)

    t_ai10 = (
        "<div style='font-size: 13px; font-weight: bold; color: #7E22CE; margin-bottom: 5px;'>📈 Longitudinal Prognosis Forecaster</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Simulates 5-year Risk Trajectory under Adherence<br/>"
        "• Compares Good Adherence vs. Untreated Progression"
        "</div>"
    )
    add_cell(root, 'srv_prog', t_ai10, c_ai, 1240, 805, 340, 115)

    # -----------------------------
    # COL 4 CARDS (Data & Cloud)
    # -----------------------------
    c_db = card_style("#059669")
    
    t_db1 = (
        "<div style='font-size: 13px; font-weight: bold; color: #047857; margin-bottom: 5px;'>🍃 MongoDB Atlas Cloud Cluster</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Dedicated Cloud Cluster: <code>Cluster0 (qukm3ui)</code><br/>"
        "• Multi-Region AWS / Oregon (us-west-2)<br/>"
        "• Production Database: <code>hepatotwin_prod</code><br/>"
        "• Network Access: Active 0.0.0.0/0 IP Whitelist"
        "</div>"
    )
    add_cell(root, 'db_atlas', t_db1, c_db, 1655, 205, 395, 130)

    t_db2 = (
        "<div style='font-size: 13px; font-weight: bold; color: #047857; margin-bottom: 5px;'>📂 Production Collections Schema</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• <code>doctors</code> : Credentials, Clinic 4B, Roles<br/>"
        "• <code>patients</code> : Clinical Records, Labs, MRNs, Passwords<br/>"
        "• <code>clinical_visits</code> : Chronological Follow-ups &amp; Stages<br/>"
        "• <code>access_logs</code> : Live Audit Trail &amp; Timestamped Ops"
        "</div>"
    )
    add_cell(root, 'db_colls', t_db2, c_db, 1655, 355, 395, 130)

    t_db3 = (
        "<div style='font-size: 13px; font-weight: bold; color: #047857; margin-bottom: 5px;'>☁️ Real-Time Bi-directional Sync</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Instant PUT Sync on Drawer Edit &amp; Save<br/>"
        "• POST Creation on New Patient Wizard<br/>"
        "• Immediate In-Memory &amp; LocalStorage Merge<br/>"
        "• Dedicated One-Click Cloud Sync Button (☁️)"
        "</div>"
    )
    add_cell(root, 'db_sync', t_db3, c_db, 1655, 505, 395, 130)

    t_db4 = (
        "<div style='font-size: 13px; font-weight: bold; color: #047857; margin-bottom: 5px;'>🛡️ Compliance &amp; Audit Trail Store</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• Action Tagging: PATIENT_CREATED, UPDATED, LOGIN<br/>"
        "• Client Forwarded-For IP Address Tracking<br/>"
        "• Immutable Audit Records for Medical Review"
        "</div>"
    )
    add_cell(root, 'db_audit', t_db4, c_db, 1655, 655, 395, 130)

    t_db5 = (
        "<div style='font-size: 13px; font-weight: bold; color: #047857; margin-bottom: 5px;'>🗄️ Static Docs &amp; 3D Assets</div>"
        "<div style='font-size: 11px; color: #475569; line-height: 1.45;'>"
        "• <code>docs/</code> : Proposal v2.0, Blueprint, Minutes<br/>"
        "• High-resolution Twin Textures &amp; WebP Assets<br/>"
        "• Dual-File Archived Studies Store"
        "</div>"
    )
    add_cell(root, 'db_files', t_db5, c_db, 1655, 805, 395, 115)

    # -----------------------------
    # 5. OFFLINE MACHINE LEARNING CONTAINER (Bottom)
    # -----------------------------
    add_cell(root, 'tier_offline', "5. Offline Machine Learning &amp; Lifecycle Pipeline", tier_box_style + "fillColor=#FFFBEB;strokeColor=#D97706;", 40, 990, 2040, 160)
    c_off = card_style("#D97706")
    
    t_off1 = (
        "<div style='font-size: 12px; font-weight: bold; color: #B45309; margin-bottom: 4px;'>📊 1. Dataset Curation</div>"
        "<div style='font-size: 10.5px; color: #475569; line-height: 1.4;'>"
        "NAHNAC Population Data, Outlier Filtering,<br/>Missing Value KNN Imputation, Standardization"
        "</div>"
    )
    add_cell(root, 'off_data', t_off1, c_off, 70, 1045, 460, 85)

    t_off2 = (
        "<div style='font-size: 12px; font-weight: bold; color: #B45309; margin-bottom: 4px;'>⚡ 2. Model Training &amp; Cross-Validation</div>"
        "<div style='font-size: 10.5px; color: #475569; line-height: 1.4;'>"
        "Multi-Task Dual-Output Regressor &amp; Classifier,<br/>Feature Importance Extraction &amp; Hyperparameter Tuning"
        "</div>"
    )
    add_cell(root, 'off_train', t_off2, c_off, 570, 1045, 460, 85)

    t_off3 = (
        "<div style='font-size: 12px; font-weight: bold; color: #B45309; margin-bottom: 4px;'>🎯 3. Clinical Baseline Benchmarking</div>"
        "<div style='font-size: 10.5px; color: #475569; line-height: 1.4;'>"
        "AUROC &amp; Brier Score Evaluation vs. Standard<br/>FIB-4 Index and NAFLD Fibrosis Score (NFS)"
        "</div>"
    )
    add_cell(root, 'off_eval', t_off3, c_off, 1070, 1045, 460, 85)

    t_off4 = (
        "<div style='font-size: 12px; font-weight: bold; color: #B45309; margin-bottom: 4px;'>📦 4. Deterministic Weight Export</div>"
        "<div style='font-size: 10.5px; color: #475569; line-height: 1.4;'>"
        "Exported Pure-Math Coefficients for Instantaneous,<br/>Deterministic In-Browser Inference (Zero Network Lag)"
        "</div>"
    )
    add_cell(root, 'off_export', t_off4, c_off, 1570, 1045, 480, 85)

    # -----------------------------
    # CONNECTION EDGES (Orthogonal, Clean)
    # -----------------------------
    edge_style = "edgeStyle=orthogonalEdgeStyle;rounded=1;orthogonalLoop=1;jettySize=auto;html=1;strokeWidth=2;strokeColor=#0284C7;endArrow=classic;fontSize=10;fontColor=#0F2338;fontStyle=1;"
    
    # Tier 1 -> Tier 2
    add_edge(root, 'e1', 'HTTPS / REST', 'fe_doc', 'gw_cdn', edge_style, exit_xy=(1, 0.5), entry_xy=(0, 0.5))
    add_edge(root, 'e2', 'Auth Tokens', 'fe_pat', 'gw_auth', edge_style, exit_xy=(1, 0.5), entry_xy=(0, 0.5))
    add_edge(root, 'e3', 'Interactive Inputs', 'fe_sim', 'gw_api', edge_style, exit_xy=(1, 0.5), entry_xy=(0, 0.5))
    
    # Tier 2 -> Tier 3
    edge_be = edge_style.replace("#0284C7", "#9333EA")
    add_edge(root, 'e4', 'Route Request', 'gw_api', 'srv_core', edge_be, exit_xy=(1, 0.5), entry_xy=(0, 0.5))
    add_edge(root, 'e5', 'OCR Ingestion', 'gw_api', 'srv_ocr', edge_be, exit_xy=(1, 0.2), entry_xy=(0, 0.5))
    add_edge(root, 'e6', 'Feature Vector', 'srv_core', 'srv_ml', edge_be, exit_xy=(1, 0.5), entry_xy=(0, 0.5))
    add_edge(root, 'e7', 'Inference Output', 'srv_ml', 'srv_twin', edge_be, exit_xy=(0.5, 1), entry_xy=(0.5, 0))
    add_edge(root, 'e8', 'Guideline Baseline', 'srv_core', 'srv_base', edge_be, exit_xy=(0.5, 1), entry_xy=(0.5, 0))
    add_edge(root, 'e8b', 'Report Data', 'srv_base', 'srv_rep', edge_be, exit_xy=(0.5, 1), entry_xy=(0.5, 0))
    
    # Tier 3 -> Tier 4
    edge_db = edge_style.replace("#0284C7", "#059669")
    add_edge(root, 'e9', 'MongoDB TLS Client', 'srv_core', 'db_atlas', edge_db, exit_xy=(1, 0.1), entry_xy=(0, 0.3))
    add_edge(root, 'e10', 'Read/Write Collections', 'db_atlas', 'db_colls', edge_db, exit_xy=(0.5, 1), entry_xy=(0.5, 0))
    add_edge(root, 'e11', 'Audit Trail Ops', 'gw_audit', 'db_audit', edge_db, exit_xy=(1, 0.7), entry_xy=(0, 0.5))
    add_edge(root, 'e12', 'Cloud Sync (PUT)', 'fe_doc', 'db_sync', edge_db, exit_xy=(1, 0.1), entry_xy=(0, 0.5))
    
    # Offline Pipeline -> ML Engine
    edge_off = edge_style.replace("#0284C7", "#D97706")
    add_edge(root, 'e13', 'Trained Coefficients', 'off_export', 'srv_ml', edge_off, exit_xy=(0.5, 0), entry_xy=(0.5, 1))
    add_edge(root, 'e14', '', 'off_data', 'off_train', edge_off, exit_xy=(1, 0.5), entry_xy=(0, 0.5))
    add_edge(root, 'e15', '', 'off_train', 'off_eval', edge_off, exit_xy=(1, 0.5), entry_xy=(0, 0.5))
    add_edge(root, 'e16', '', 'off_eval', 'off_export', edge_off, exit_xy=(1, 0.5), entry_xy=(0, 0.5))


# ==============================================================================
# 2. COMPLETE ERD DIAGRAM (Fixed CSS Font, Clean Spacing, Zero Overlap)
# ==============================================================================
def build_erd(root):
    # Title Header Block
    header_style = "rounded=1;arcSize=6;fillColor=#0F2338;strokeColor=#1C3854;fontColor=#FFFFFF;html=1;align=left;spacingLeft=30;verticalAlign=middle;shadow=1;"
    title_text = (
        "<div style='font-size: 20px; font-weight: bold; color: #45AAA6; margin-bottom: 4px;'>"
        "HepatoTwin <span style='color: #FFFFFF; font-size: 18px;'>— Entity-Relationship Diagram (ERD)</span>"
        "</div>"
        "<div style='font-size: 12px; color: #94A3B8;'>"
        "Production Cloud Schema: MongoDB Atlas (`hepatotwin_prod`) &amp; Relational Clinical Model | Graduation Project 2026"
        "</div>"
    )
    add_cell(root, 'erd_title', title_text, header_style, 40, 30, 2040, 85)

    # Legend Badges
    leg_base = "rounded=1;fontColor=#FFFFFF;html=1;align=center;verticalAlign=middle;fontSize=11;fontStyle=1;shadow=1;"
    add_cell(root, 'erd_leg_pk', "🔑 Primary Key [PK]", leg_base + "fillColor=#DC2626;strokeColor=#B91C1C;", 1480, 52, 170, 38)
    add_cell(root, 'erd_leg_fk', "🔗 Foreign Key [FK]", leg_base + "fillColor=#2563EB;strokeColor=#1D4ED8;", 1670, 52, 170, 38)
    add_cell(root, 'erd_leg_att', "Attributes &amp; Enums", leg_base + "fillColor=#0D9488;strokeColor=#0F766E;", 1860, 52, 170, 38)

    # Table Entity builder helper
    def add_table_entity(entity_id, table_name, category, fields, x, y, w, h, header_color="#1C3854"):
        hdr_style = f"swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=36;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;whiteSpace=wrap;html=1;fillColor={header_color};strokeColor=#0F2338;fontColor=#FFFFFF;rounded=1;arcSize=6;shadow=1;"
        hdr_val = f"<div style='font-size:13px; font-weight:bold; color:#FFFFFF;'>{table_name}</div><div style='font-size:10px; color:#94A3B8;'>[{category}]</div>"
        add_cell(root, entity_id, hdr_val, hdr_style, x, y, w, h)
        
        row_y = 36
        for idx, (f_type, f_name, f_datatype) in enumerate(fields):
            row_id = f"{entity_id}_f{idx}"
            row_bg = "#FFFFFF" if idx % 2 == 0 else "#F8FAFC"
            
            badge = ""
            if "PK" in f_type:
                badge = "<span style='color: #DC2626; font-weight: bold;'>[PK]</span> "
            elif "FK" in f_type:
                badge = "<span style='color: #2563EB; font-weight: bold;'>[FK]</span> "
            else:
                badge = "<span style='color: #94A3B8;'>•</span> "
                
            row_val = f"{badge}<b>{f_name}</b> : <span style='color: #0D9488;'>{f_datatype}</span>"
            row_style = f"text;strokeColor=none;fillColor={row_bg};align=left;verticalAlign=middle;spacingLeft=10;spacingRight=10;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;whiteSpace=wrap;html=1;fontSize=11;fontFamily=monospace;"
            add_cell(root, row_id, row_val, row_style, 0, row_y, w, 25, parent=entity_id, vertex='1')
            row_y += 25

    # 1. DOCTORS TABLE (Row 1, Col 1)
    doc_fields = [
        ("PK", "doctor_id", "ObjectId / VARCHAR(36)"),
        ("ATT", "name", "VARCHAR(100)"),
        ("ATT", "email", "VARCHAR(120) [UNIQUE]"),
        ("ATT", "password_hash", "VARCHAR(255)"),
        ("ATT", "role", "ENUM('consultant', 'specialist')"),
        ("ATT", "clinic_name", "VARCHAR(100)"),
        ("ATT", "phone", "VARCHAR(25)"),
        ("ATT", "last_login", "TIMESTAMP WITH TIME ZONE"),
        ("ATT", "created_at", "TIMESTAMP")
    ]
    add_table_entity('tbl_doctors', 'DOCTORS', 'Core Identity & Auth', doc_fields, 40, 150, 350, 265, header_color="#0F2338")

    # 2. PATIENTS TABLE (Row 1, Col 2)
    pat_fields = [
        ("PK", "patient_id", "ObjectId / VARCHAR(36)"),
        ("FK", "assigned_doctor_id", "VARCHAR(36) -> DOCTORS"),
        ("ATT", "mrn", "VARCHAR(20) [UNIQUE]"),
        ("ATT", "name", "VARCHAR(120)"),
        ("ATT", "age", "INT (1..120)"),
        ("ATT", "sex", "ENUM('m', 'f')"),
        ("ATT", "phone", "VARCHAR(25)"),
        ("ATT", "username", "VARCHAR(50) [UNIQUE]"),
        ("ATT", "password", "VARCHAR(255)"),
        ("ATT", "active_status", "BOOLEAN (DEFAULT TRUE)"),
        ("ATT", "created_at", "TIMESTAMP"),
        ("ATT", "updated_at", "TIMESTAMP")
    ]
    add_table_entity('tbl_patients', 'PATIENTS', 'Subject Identity & Records', pat_fields, 440, 150, 360, 340, header_color="#1E293B")

    # 3. CLINICAL_VISITS TABLE (Row 1, Col 3)
    visit_fields = [
        ("PK", "visit_id", "ObjectId / VARCHAR(36)"),
        ("FK", "patient_id", "VARCHAR(36) -> PATIENTS"),
        ("FK", "doctor_id", "VARCHAR(36) -> DOCTORS"),
        ("ATT", "visit_date", "DATE"),
        ("ATT", "next_visit_date", "DATE"),
        ("ATT", "condition_type", "ENUM('masld', 'mash', 'cirr')"),
        ("ATT", "current_stage", "ENUM('F0','F1','F2','F3','F4')"),
        ("ATT", "meld_score", "DECIMAL(4,1) (6.0..40.0)"),
        ("ATT", "priority_rank", "INT (Calculated Priority)"),
        ("ATT", "clinical_notes", "TEXT / JSON(ar, en)"),
        ("ATT", "active_flags", "ARRAY[VARCHAR]")
    ]
    add_table_entity('tbl_visits', 'CLINICAL_VISITS', 'Longitudinal Follow-up', visit_fields, 850, 150, 360, 315, header_color="#0F766E")

    # 4. LAB_RESULTS (Row 1, Col 4)
    lab_fields = [
        ("PK", "lab_id", "ObjectId / VARCHAR(36)"),
        ("FK", "visit_id", "VARCHAR(36) -> VISITS"),
        ("FK", "patient_id", "VARCHAR(36) -> PATIENTS"),
        ("ATT", "alt_sgpt", "FLOAT (U/L)"),
        ("ATT", "ast_sgot", "FLOAT (U/L)"),
        ("ATT", "albumin", "FLOAT (g/dL)"),
        ("ATT", "total_bilirubin", "FLOAT (mg/dL)"),
        ("ATT", "platelet_count", "FLOAT (10^3/uL)"),
        ("ATT", "inr", "FLOAT (Ratio)"),
        ("ATT", "sodium_na", "FLOAT (mEq/L)"),
        ("ATT", "fib4_score", "DECIMAL(4,2)"),
        ("ATT", "nfs_score", "DECIMAL(4,2)"),
        ("ATT", "ocr_confidence", "FLOAT (0.0..1.0)")
    ]
    add_table_entity('tbl_labs', 'LAB_RESULTS', 'Biochemical & OCR Ingestion', lab_fields, 1260, 150, 350, 365, header_color="#0369A1")

    # 5. ULTRASOUND_SCANS (Row 1, Col 5)
    us_fields = [
        ("PK", "scan_id", "ObjectId / VARCHAR(36)"),
        ("FK", "visit_id", "VARCHAR(36) -> VISITS"),
        ("FK", "patient_id", "VARCHAR(36) -> PATIENTS"),
        ("ATT", "scan_date", "DATE"),
        ("ATT", "steatosis_grade", "ENUM('us0','us1','us2','us3','fib')"),
        ("ATT", "elastography_kpa", "DECIMAL(4,1) (kPa)"),
        ("ATT", "nodularity_score", "DECIMAL(3,2) (0.0..1.0)"),
        ("ATT", "focal_lesion_flag", "BOOLEAN"),
        ("ATT", "lesion_segment", "VARCHAR(50) (e.g. Seg VIII)"),
        ("ATT", "lesion_size_mm", "DECIMAL(4,1)"),
        ("ATT", "scan_image_url", "VARCHAR(255)")
    ]
    add_table_entity('tbl_us', 'ULTRASOUND_SCANS', 'Imaging & Elastography', us_fields, 1660, 150, 360, 315, header_color="#4338CA")

    # -----------------------------
    # ROW 2 TABLES (y = 570)
    # -----------------------------

    # 6. ACCESS_LOGS TABLE (Row 2, Col 1)
    log_fields = [
        ("PK", "log_id", "ObjectId"),
        ("ATT", "username", "VARCHAR(60)"),
        ("ATT", "role", "ENUM('doctor', 'patient', 'system')"),
        ("ATT", "action", "ENUM('LOGIN', 'PATIENT_ADD', 'PUT_SYNC')"),
        ("ATT", "patient_mrn", "VARCHAR(20) [OPTIONAL]"),
        ("ATT", "ip_address", "VARCHAR(45)"),
        ("ATT", "user_agent", "VARCHAR(255)"),
        ("ATT", "timestamp", "TIMESTAMP WITH TIME ZONE")
    ]
    add_table_entity('tbl_logs', 'ACCESS_LOGS', 'Security Audit Trail & Compliance', log_fields, 40, 570, 350, 240, header_color="#334155")

    # 7. DIGITAL_TWIN_3D TABLE (Row 2, Col 2)
    twin_fields = [
        ("PK", "twin_id", "ObjectId / VARCHAR(36)"),
        ("FK", "patient_id", "VARCHAR(36) -> PATIENTS"),
        ("FK", "scan_id", "VARCHAR(36) -> SCANS"),
        ("ATT", "fibrosis_stage", "ENUM('F0','F1','F2','F3','F4')"),
        ("ATT", "tissue_stiffness_kpa","FLOAT (kPa)"),
        ("ATT", "nodularity_index", "FLOAT (0.0..1.0)"),
        ("ATT", "liver_volume_cm3", "INT (e.g. 1540 cm3)"),
        ("ATT", "geometry_model_url", "VARCHAR(255) (Three.js mesh)"),
        ("ATT", "vessel_highlights", "JSON (Porta, IVC, Gallbladder)"),
        ("ATT", "stage_color_hex", "VARCHAR(10) (e.g. #45AAA6)"),
        ("ATT", "reconstructed_at", "TIMESTAMP")
    ]
    add_table_entity('tbl_twin', 'DIGITAL_TWIN_3D', 'Anatomical Digital Twin', twin_fields, 440, 570, 360, 315, header_color="#7C3AED")

    # 8. AI_PREDICTIONS TABLE (Row 2, Col 3)
    pred_fields = [
        ("PK", "prediction_id", "ObjectId / VARCHAR(36)"),
        ("FK", "visit_id", "VARCHAR(36) -> VISITS"),
        ("FK", "patient_id", "VARCHAR(36) -> PATIENTS"),
        ("ATT", "masld_prob_pct", "DECIMAL(5,2) (0.00..100.00%)"),
        ("ATT", "fibrosis_risk_pct", "DECIMAL(5,2) (0.00..100.00%)"),
        ("ATT", "estimated_stage", "ENUM('F0','F1','F2','F3','F4')"),
        ("ATT", "diabetes_feature_wt", "DECIMAL(4,2) (XAI Attribution)"),
        ("ATT", "ultrasound_feature_wt", "DECIMAL(4,2) (XAI Attribution)"),
        ("ATT", "enzymes_feature_wt", "DECIMAL(4,2) (XAI Attribution)"),
        ("ATT", "model_version", "VARCHAR(50) (NAHNAC_v2.4)"),
        ("ATT", "calculated_at", "TIMESTAMP")
    ]
    add_table_entity('tbl_ai', 'AI_PREDICTIONS', 'Dual-Goal ML Predictions', pred_fields, 850, 570, 360, 315, header_color="#9333EA")

    # 9. TREATMENT_PLANS TABLE (Row 2, Col 4)
    plan_fields = [
        ("PK", "plan_id", "ObjectId / VARCHAR(36)"),
        ("FK", "patient_id", "VARCHAR(36) -> PATIENTS"),
        ("FK", "doctor_id", "VARCHAR(36) -> DOCTORS"),
        ("ATT", "template_name", "VARCHAR(50) (e.g. MASLD_EASL)"),
        ("ATT", "caloric_target", "VARCHAR(100)"),
        ("ATT", "protein_intake", "VARCHAR(100)"),
        ("ATT", "meal_distribution", "TEXT"),
        ("ATT", "restricted_items", "TEXT"),
        ("ATT", "sleep_hours_target", "DECIMAL(3,1) (e.g. 7.5 hrs)"),
        ("ATT", "sleep_schedule", "VARCHAR(100) (Bed & Wake)"),
        ("ATT", "med_adherence_pct", "INT (0..100%)"),
        ("ATT", "diet_adherence_pct", "INT (0..100%)"),
        ("ATT", "created_at", "TIMESTAMP")
    ]
    add_table_entity('tbl_plans', 'TREATMENT_PLANS', 'Lifestyle & Nutrition Care', plan_fields, 1260, 570, 350, 365, header_color="#D97706")

    # 10. CLINICAL_STUDIES_ARCHIVE TABLE (Row 2, Col 5)
    study_fields = [
        ("PK", "study_id", "ObjectId / VARCHAR(36)"),
        ("FK", "patient_id", "VARCHAR(36) -> PATIENTS"),
        ("ATT", "title", "VARCHAR(120)"),
        ("ATT", "study_date", "DATE"),
        ("ATT", "finding_summary", "TEXT"),
        ("ATT", "visibility", "ENUM('shared', 'private')"),
        ("ATT", "thumbnail_url", "VARCHAR(255)"),
        ("ATT", "attachment_url", "VARCHAR(255)"),
        ("ATT", "uploaded_at", "TIMESTAMP")
    ]
    add_table_entity('tbl_studies', 'CLINICAL_STUDIES', 'Dual-File Archive (General/Private)', study_fields, 1660, 570, 360, 265, header_color="#B45309")

    # -----------------------------
    # RELATIONSHIP EDGES (Crow's Foot 1:N & 1:1)
    # -----------------------------
    erd_edge = "edgeStyle=orthogonalEdgeStyle;rounded=1;orthogonalLoop=1;jettySize=auto;html=1;strokeWidth=2;strokeColor=#2563EB;endArrow=ERmany;endFill=0;startArrow=ERone;startFill=0;fontSize=11;fontStyle=1;fontColor=#1E293B;"
    erd_1to1 = "edgeStyle=orthogonalEdgeStyle;rounded=1;orthogonalLoop=1;jettySize=auto;html=1;strokeWidth=2;strokeColor=#7C3AED;endArrow=ERone;endFill=0;startArrow=ERone;startFill=0;fontSize=11;fontStyle=1;fontColor=#1E293B;"

    # 1. DOCTORS (1) -> (N) PATIENTS
    add_edge(root, 'rel_doc_pat', '1 : N  Oversees', 'tbl_doctors', 'tbl_patients', erd_edge, exit_xy=(1, 0.3), entry_xy=(0, 0.3))
    
    # 2. DOCTORS (1) -> (N) CLINICAL_VISITS
    add_edge(root, 'rel_doc_vis', '1 : N  Conducts', 'tbl_doctors', 'tbl_visits', erd_edge, exit_xy=(0.8, 1), entry_xy=(0.1, 0))
    
    # 3. PATIENTS (1) -> (N) CLINICAL_VISITS
    add_edge(root, 'rel_pat_vis', '1 : N  Has Visits', 'tbl_patients', 'tbl_visits', erd_edge, exit_xy=(1, 0.4), entry_xy=(0, 0.4))
    
    # 4. CLINICAL_VISITS (1) -> (1) LAB_RESULTS
    add_edge(root, 'rel_vis_lab', '1 : 1  Records', 'tbl_visits', 'tbl_labs', erd_1to1, exit_xy=(1, 0.3), entry_xy=(0, 0.3))
    
    # 5. CLINICAL_VISITS (1) -> (1) ULTRASOUND_SCANS
    add_edge(root, 'rel_vis_us', '1 : 1  Performs', 'tbl_visits', 'tbl_us', erd_1to1, exit_xy=(1, 0.6), entry_xy=(0, 0.6))
    
    # 6. CLINICAL_VISITS (1) -> (1) AI_PREDICTIONS
    add_edge(root, 'rel_vis_ai', '1 : 1  Infers', 'tbl_visits', 'tbl_ai', erd_1to1, exit_xy=(0.5, 1), entry_xy=(0.5, 0))
    
    # 7. PATIENTS (1) -> (N) DIGITAL_TWIN_3D
    add_edge(root, 'rel_pat_twin', '1 : N  Constructs', 'tbl_patients', 'tbl_twin', erd_edge, exit_xy=(0.5, 1), entry_xy=(0.5, 0))
    
    # 8. ULTRASOUND_SCANS (1) -> (1) DIGITAL_TWIN_3D
    add_edge(root, 'rel_us_twin', '1 : 1  Reconstructs Mesh', 'tbl_us', 'tbl_twin', erd_1to1, exit_xy=(0.5, 1), entry_xy=(1, 0.7))
    
    # 9. PATIENTS (1) -> (N) TREATMENT_PLANS
    add_edge(root, 'rel_pat_plans', '1 : N  Prescribes', 'tbl_patients', 'tbl_plans', erd_edge, exit_xy=(0.8, 1), entry_xy=(0.1, 0))
    
    # 10. PATIENTS (1) -> (N) CLINICAL_STUDIES
    add_edge(root, 'rel_pat_std', '1 : N  Archives', 'tbl_patients', 'tbl_studies', erd_edge, exit_xy=(0.95, 1), entry_xy=(0.3, 0))


if __name__ == '__main__':
    create_drawio_file(
        filename='HepatoTwin_Architecture.drawio',
        diagram_name='HepatoTwin System Architecture',
        diagram_id='hepatotwin_arch_v2',
        width=2140,
        height=1200,
        root_elements_fn=build_architecture
    )
    create_drawio_file(
        filename='HepatoTwin_ERD.drawio',
        diagram_name='HepatoTwin Complete ERD',
        diagram_id='hepatotwin_erd_v2',
        width=2140,
        height=1100,
        root_elements_fn=build_erd
    )
