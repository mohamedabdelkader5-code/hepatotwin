import xml.etree.ElementTree as ET

def generate_pictorial_drawio():
    mxfile = ET.Element('mxfile', {
        'host': 'app.diagrams.net',
        'modified': '2026-11-16T17:15:00.000Z',
        'agent': 'Mozilla/5.0 HepatoTwin Studio',
        'version': '24.7.5',
        'type': 'device'
    })
    diagram = ET.SubElement(mxfile, 'diagram', {
        'name': 'Figure 1 System Architecture',
        'id': 'hepatotwin_pictorial_arch'
    })
    model = ET.SubElement(diagram, 'mxGraphModel', {
        'dx': '1200',
        'dy': '850',
        'grid': '1',
        'gridSize': '10',
        'guides': '1',
        'tooltips': '1',
        'connect': '1',
        'arrows': '1',
        'fold': '1',
        'page': '1',
        'pageScale': '1',
        'pageWidth': '1200',
        'pageHeight': '820',
        'background': '#FFFFFF',
        'math': '0',
        'shadow': '0'
    })
    root = ET.SubElement(model, 'root')
    ET.SubElement(root, 'mxCell', {'id': '0'})
    ET.SubElement(root, 'mxCell', {'id': '1', 'parent': '0'})

    def add_node(id_val, value, style, x, y, w, h, parent='1'):
        cell = ET.SubElement(root, 'mxCell', {
            'id': str(id_val),
            'value': value,
            'style': style,
            'parent': str(parent),
            'vertex': '1'
        })
        ET.SubElement(cell, 'mxGeometry', {
            'x': str(x),
            'y': str(y),
            'width': str(w),
            'height': str(h),
            'as': 'geometry'
        })
        return cell

    def add_edge(id_val, value, source, target, style, exit_xy=None, entry_xy=None):
        st = style
        if exit_xy:
            st += f"exitX={exit_xy[0]};exitY={exit_xy[1]};exitDx=0;exitDy=0;"
        if entry_xy:
            st += f"entryX={entry_xy[0]};entryY={entry_xy[1]};entryDx=0;entryDy=0;"
        cell = ET.SubElement(root, 'mxCell', {
            'id': str(id_val),
            'value': value,
            'style': st,
            'parent': '1',
            'edge': '1',
            'source': str(source),
            'target': str(target)
        })
        ET.SubElement(cell, 'mxGeometry', {
            'relative': '1',
            'as': 'geometry'
        })
        return cell

    # Style definitions
    box_style = "rounded=0;whiteSpace=wrap;html=1;strokeColor=#1E293B;strokeWidth=2;fillColor=none;align=center;verticalAlign=top;spacingTop=-30;fontStyle=1;fontSize=15;fontColor=#0F172A;"
    actor_doc = "shape=umlActor;verticalLabelPosition=bottom;verticalAlign=top;html=1;outlineConnect=0;fillColor=#E0F2FE;strokeColor=#0284C7;strokeWidth=2;fontStyle=1;fontSize=12;fontColor=#0F172A;"
    actor_pat = "shape=umlActor;verticalLabelPosition=bottom;verticalAlign=top;html=1;outlineConnect=0;fillColor=#ECFDF5;strokeColor=#10B981;strokeWidth=2;fontStyle=1;fontSize=12;fontColor=#0F172A;"
    screen_style = "shape=image;html=1;verticalAlign=top;verticalLabelPosition=bottom;labelBackgroundColor=#ffffff;imageAspect=0;aspect=fixed;image=https://cdn-icons-png.flaticon.com/512/3039/3039387.png;fontSize=11;fontStyle=1;fontColor=#0F172A;"
    screen_rect = "rounded=1;arcSize=8;whiteSpace=wrap;html=1;fillColor=#F8FAFC;strokeColor=#334155;strokeWidth=1.5;fontStyle=1;fontSize=11;fontColor=#0F172A;"
    server_style = "shape=cube;whiteSpace=wrap;html=1;boundedLbl=1;backgroundOutline=1;darkOpacity=0.08;darkOpacity2=0.15;size=24;fillColor=#475569;strokeColor=#1E293B;strokeWidth=2;fontColor=#FFFFFF;fontStyle=1;fontSize=14;shadow=1;"
    db_style = "shape=cylinder3;whiteSpace=wrap;html=1;boundedLbl=1;backgroundOutline=1;size=14;fillColor=#0284C7;strokeColor=#0369A1;strokeWidth=1.5;fontColor=#FFFFFF;fontStyle=1;fontSize=11;shadow=1;"
    engine_style = "rounded=1;arcSize=10;whiteSpace=wrap;html=1;fillColor=#FAF5FF;strokeColor=#9333EA;strokeWidth=1.8;fontStyle=1;fontSize=11;fontColor=#581C87;shadow=1;"
    decision_style = "rounded=1;arcSize=10;whiteSpace=wrap;html=1;fillColor=#FEF2F2;strokeColor=#EF4444;strokeWidth=1.8;fontStyle=1;fontSize=11;fontColor=#991B1B;shadow=1;"
    notifier_style = "shape=note;whiteSpace=wrap;html=1;backgroundOutline=1;darkOpacity=0.05;size=14;fillColor=#FEF3C7;strokeColor=#D97706;strokeWidth=1.5;fontStyle=1;fontSize=11;fontColor=#92400E;shadow=1;"
    edge_style = "edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;strokeColor=#1E293B;strokeWidth=1.8;endArrow=classic;fontSize=10;fontStyle=1;fontColor=#1E293B;labelBackgroundColor=#FFFFFF;"
    edge_dash = "edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;strokeColor=#475569;strokeWidth=1.8;dashed=1;endArrow=classic;fontSize=10;fontStyle=1;fontColor=#475569;labelBackgroundColor=#FFFFFF;"

    # 1. Left Box: Client side
    add_node('box_client', "Client side", box_style, 60, 80, 290, 570)
    add_node('act_doc', "PHYSICIAN", actor_doc, 90, 140, 50, 75)
    add_node('scr_doc', "Physician Workstation<br>&amp; 3D Twin Console", screen_rect, 205, 140, 125, 75)
    
    add_node('act_pat', "PATIENT", actor_pat, 90, 480, 50, 75)
    add_node('scr_pat', "Patient Health Portal<br>&amp; Care Plan View", screen_rect, 205, 480, 125, 75)

    # Client-side access arrows
    add_edge('e_acc1', "Access", 'act_doc', 'scr_doc', "edgeStyle=none;html=1;strokeColor=#1E293B;strokeWidth=1.8;endArrow=classic;fontSize=10;fontStyle=1;labelBackgroundColor=#FFFFFF;")
    add_edge('e_acc2', "Access", 'act_pat', 'scr_pat', "edgeStyle=none;html=1;strokeColor=#1E293B;strokeWidth=1.8;endArrow=classic;fontSize=10;fontStyle=1;labelBackgroundColor=#FFFFFF;")

    # 2. Central Server
    add_node('srv_main', "Server<br><span style='font-size:10px; font-weight:normal;'>(Vercel Edge &amp; Node.js)</span>", server_style, 440, 240, 120, 140)

    # 3. Right Box: Server Side
    add_node('box_server', "Server Side", box_style, 640, 80, 480, 570)
    add_node('eng_ai', "📷 Dual-Goal AI Engine<br>&amp; 3D Twin Morphometry", engine_style, 920, 120, 160, 70)
    add_node('eng_dec', "🔀 Decision Engine<br>&amp; Clinical Guidelines", decision_style, 920, 290, 160, 65)
    add_node('db_res', "Results Storage<br>(MongoDB Atlas)", db_style, 780, 260, 110, 80)
    add_node('notif', "✉️ Result Notifier<br>&amp; Clinical Advisory PDF", notifier_style, 780, 400, 120, 70)
    add_node('db_exam', "Clinical Visits &amp;<br>Audit Trail Store", db_style, 780, 530, 110, 80)

    # Edges from/to Server
    # Screen Doc <-> Server
    add_edge('e_doc_sub', "Start/Submit Labs", 'scr_doc', 'srv_main', edge_style, exit_xy=(1, 0.4), entry_xy=(0, 0.2))
    add_edge('e_doc_alt', "Priority &amp; Alerts", 'srv_main', 'scr_doc', edge_style, exit_xy=(0, 0.4), entry_xy=(1, 0.7))

    # Patient -> Server
    add_edge('e_pat_srv', "Patient Access &amp; Sync", 'scr_pat', 'srv_main', edge_style, exit_xy=(1, 0.5), entry_xy=(0, 0.85))

    # Server <-> AI Engine
    add_edge('e_srv_ai', "Patient Stream / Lab Features", 'srv_main', 'eng_ai', edge_style, exit_xy=(1, 0.2), entry_xy=(0, 0.5))

    # AI Engine -> Decision Engine
    add_edge('e_ai_dec', "Predicted Risk &amp; Morphometry", 'eng_ai', 'eng_dec', edge_style, exit_xy=(0.5, 1), entry_xy=(0.5, 0))

    # Decision Engine -> Server
    add_edge('e_dec_srv', "Fibrosis Stage &amp; Decisions", 'eng_dec', 'srv_main', edge_style, exit_xy=(0, 0.5), entry_xy=(1, 0.5))

    # Server -> Results Storage
    add_edge('e_srv_res', "Save Result", 'srv_main', 'db_res', edge_style, exit_xy=(1, 0.65), entry_xy=(0, 0.5))

    # Server -> Result Notifier (Dashed)
    add_edge('e_srv_notif', "Send Alert", 'srv_main', 'notif', edge_dash, exit_xy=(0.7, 1), entry_xy=(0, 0.3))

    # Result Notifier -> Physician Console
    add_edge('e_notif_doc', "Advisory Ready Notification", 'notif', 'scr_doc', edge_style, exit_xy=(0, 0.7), entry_xy=(0.5, 1))

    # Server -> Exam Data Storage
    add_edge('e_srv_data', "Longitudinal Data I/O", 'srv_main', 'db_exam', edge_style, exit_xy=(0.5, 1), entry_xy=(0, 0.5))

    # Caption at bottom
    caption_text = "<b><i>Figure 1 System architecture of proposed HepatoTwin platform</i></b>"
    caption_style = "text;html=1;align=center;verticalAlign=middle;resizable=0;points=[];autosize=1;strokeColor=none;fillColor=none;fontSize=16;fontFamily=Times New Roman;"
    add_node('caption', caption_text, caption_style, 380, 700, 440, 40)

    tree = ET.ElementTree(mxfile)
    ET.indent(tree, space="  ", level=0)
    tree.write("HepatoTwin_Pictorial_Architecture.drawio", encoding='utf-8', xml_declaration=True)
    tree.write("docs/HepatoTwin_Pictorial_Architecture.drawio", encoding='utf-8', xml_declaration=True)
    print("Generated HepatoTwin_Pictorial_Architecture.drawio successfully!")

if __name__ == '__main__':
    generate_pictorial_drawio()
