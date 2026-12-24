from pathlib import Path

from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer


OUTPUT = Path(__file__).with_name("AutoCAD_Mini_Project_Report.pdf")


def build_report():
    styles = getSampleStyleSheet()
    title = ParagraphStyle(
        "TitleCentered",
        parent=styles["Title"],
        alignment=TA_CENTER,
        fontSize=20,
        leading=24,
    )
    body = styles["BodyText"]
    body.fontSize = 10
    body.leading = 14

    document = SimpleDocTemplate(
        str(OUTPUT),
        pagesize=A4,
        rightMargin=18 * mm,
        leftMargin=18 * mm,
        topMargin=18 * mm,
        bottomMargin=18 * mm,
        title="Real-World AutoCAD Mini Project",
    )

    story = [
        Spacer(1, 35 * mm),
        Paragraph("Real-World AutoCAD Mini Project", title),
        Spacer(1, 8 * mm),
        Paragraph("Architecture | Civil | Mechanical", styles["Heading2"]),
        Spacer(1, 20 * mm),
        Paragraph("Project report", styles["Heading3"]),
        PageBreak(),
        Paragraph("1. Introduction and objectives", styles["Heading1"]),
        Paragraph(
            "This submission presents an Architecture, Civil, and Mechanical "
            "AutoCAD mini-project. Metric millimetre units are used unless "
            "stated otherwise. The project demonstrates 2D drafting, site and "
            "section presentation, mechanical assembly, and 3D or isometric "
            "visualization.",
            body,
        ),
        Spacer(1, 5 * mm),
        Paragraph("Project assumptions", styles["Heading2"]),
        Paragraph(
            "Architecture: 12,000 x 9,000 mm building concept; Civil: "
            "30,000 x 20,000 mm plot concept; Mechanical: millimetre concept "
            "parts and assembly; presentation sheets: A3.",
            body,
        ),
        Spacer(1, 5 * mm),
        Paragraph("2. Workflow", styles["Heading1"]),
        Paragraph(
            "<b>Setup:</b> units, A3 layouts, title blocks, layers, line types, "
            "text styles, and dimensions were configured before drafting.",
            body,
        ),
        Paragraph(
            "<b>Architecture:</b> establish the plan, walls and openings, "
            "furniture and room labels, followed by elevation and 3D "
            "visualization.",
            body,
        ),
        Paragraph(
            "<b>Civil:</b> establish the boundary, building placement, access, "
            "setbacks, drainage, north arrow, scale bar, and building section.",
            body,
        ),
        Paragraph(
            "<b>Mechanical:</b> create separate parts for the base, bracket, "
            "shaft, moving jaw, and handle/knob; prepare views, assembly "
            "relationships, dimensions, balloons, and BOM.",
            body,
        ),
        PageBreak(),
        Paragraph("3. Outputs and checks", styles["Heading1"]),
        Paragraph(
            "Final outputs should include editable DWG/DXF files, PDF sheets, "
            "and 3D/assembly or isometric views. Verify unit consistency, "
            "scales, external references, layer visibility, title blocks, "
            "readable dimensions, and drawing/report filenames.",
            body,
        ),
        Spacer(1, 5 * mm),
        Paragraph("Submission checklist", styles["Heading2"]),
        Paragraph(
            "Architecture plan, elevation and 3D output; Civil site plan and "
            "section; Mechanical assembly and at least three to four parts; "
            "orthographic views and BOM; A3 PDF sheets; report screenshots; "
            "and final reference checks.",
            body,
        ),
        Spacer(1, 5 * mm),
        Paragraph("4. Challenges and conclusion", styles["Heading1"]),
        Paragraph(
            "AutoCAD Web feature availability can differ from desktop AutoCAD, "
            "especially for 3D solids and advanced assembly tools. Desktop-only "
            "work should be identified in the submitted report. The final "
            "DWG/PDF package should retain consistent geometry and units.",
            body,
        ),
    ]

    document.build(story)
    print(OUTPUT)


if __name__ == "__main__":
    build_report()
