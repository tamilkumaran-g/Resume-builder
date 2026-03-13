from io import BytesIO

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

from models import ResumePayload


def _section_title(title: str) -> Paragraph:
    style = ParagraphStyle(
        name='SectionTitle',
        fontName='Helvetica-Bold',
        fontSize=10,
        textColor=colors.HexColor('#334155'),
        spaceAfter=5,
        spaceBefore=8,
        uppercase=True,
    )
    return Paragraph(title.upper(), style)


def build_resume_pdf(resume: ResumePayload) -> bytes:
    buffer = BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        leftMargin=36,
        rightMargin=36,
        topMargin=36,
        bottomMargin=36,
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'ResumeTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=22,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=8,
    )
    normal_style = ParagraphStyle(
        'Body',
        parent=styles['BodyText'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=colors.HexColor('#334155'),
    )
    subtitle_style = ParagraphStyle(
        'Subtitle',
        parent=styles['BodyText'],
        fontName='Helvetica-Bold',
        fontSize=10,
        textColor=colors.HexColor('#0f172a'),
    )

    story = []

    story.append(Paragraph(resume.personal.fullName, title_style))

    contact_line = ' | '.join(
        [
            resume.personal.email,
            resume.personal.phone,
            resume.personal.location,
            resume.personal.linkedin,
            resume.personal.website,
        ]
    )
    story.append(Paragraph(contact_line, normal_style))
    story.append(Spacer(1, 10))

    story.append(_section_title('Professional Summary'))
    story.append(Paragraph(resume.summary or '-', normal_style))

    story.append(_section_title('Experience'))
    for item in resume.experience:
        story.append(Paragraph(f"{item.position} - {item.company}", subtitle_style))
        story.append(Paragraph(item.duration or '', normal_style))
        story.append(Paragraph(item.description or '-', normal_style))
        story.append(Spacer(1, 4))

    story.append(_section_title('Education'))
    for item in resume.education:
        story.append(Paragraph(f"{item.degree} - {item.institution}", subtitle_style))
        story.append(Paragraph(f"{item.startYear} - {item.endYear}", normal_style))

    story.append(_section_title('Projects'))
    for item in resume.projects:
        story.append(Paragraph(item.title or '-', subtitle_style))
        story.append(Paragraph(item.description or '-', normal_style))
        story.append(Paragraph(item.technologies or '-', normal_style))
        story.append(Spacer(1, 4))

    story.append(_section_title('Skills'))
    skills_data = [[', '.join(resume.skills) or '-']]
    skills_table = Table(skills_data, colWidths=[510])
    skills_table.setStyle(
        TableStyle(
            [
                ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#f8fafc')),
                ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#334155')),
                ('FONTNAME', (0, 0), (-1, -1), 'Helvetica'),
                ('FONTSIZE', (0, 0), (-1, -1), 9),
                ('BOX', (0, 0), (-1, -1), 0.3, colors.HexColor('#cbd5e1')),
                ('LEFTPADDING', (0, 0), (-1, -1), 8),
                ('RIGHTPADDING', (0, 0), (-1, -1), 8),
                ('TOPPADDING', (0, 0), (-1, -1), 6),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
            ]
        )
    )
    story.append(skills_table)

    doc.build(story)
    return buffer.getvalue()
