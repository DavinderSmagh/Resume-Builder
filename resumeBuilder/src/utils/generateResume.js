import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, WidthType, BorderStyle, ShadingType, LevelFormat, HeadingLevel
} from 'docx'
import { saveAs } from 'file-saver'

const border = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' }
const borders = { top: border, bottom: border, left: border, right: border }

/**
 * Generates and downloads a .docx resume from form data.
 * @param {Object} formData - The complete form data object.
 * @param {Set} skippedSteps - Set of step IDs the user chose to skip.
 */
export async function generateResume(formData, skippedSteps) {
  const { personal, summary, experience, skills, competencies, achievements, education, certifications, fileName } = formData

  const children = []

  // ─── HEADER ────────────────────────────────────
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: personal.name || 'Your Name',
          bold: true,
          size: 32,
          color: '1A3557',
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { after: 0 },
    })
  )

  if (personal.tagline) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: personal.tagline,
            size: 20,
            color: '2E86AB',
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 60 },
      })
    )
  }

  const contactParts = [personal.location, personal.phone, personal.email].filter(Boolean)
  if (contactParts.length > 0) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: contactParts.join(' | '), size: 20 })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
      })
    )
  }

  // ─── PROFESSIONAL SUMMARY ─────────────────────
  if (!skippedSteps.has('summary') && summary.trim()) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun('PROFESSIONAL SUMMARY')],
      }),
      new Paragraph({
        children: [new TextRun({ text: summary })],
        spacing: { after: 160 },
      })
    )
  }

  // ─── PROFESSIONAL EXPERIENCE ──────────────────
  if (!skippedSteps.has('experience')) {
    const validJobs = experience.filter(j => j.title.trim() || j.company.trim())
    if (validJobs.length > 0) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [new TextRun('PROFESSIONAL EXPERIENCE')],
        })
      )

      validJobs.forEach((job, i) => {
        if (job.title) {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: job.title, bold: true, size: 24 })],
              spacing: { after: 0 },
            })
          )
        }

        const meta = [job.company, job.location].filter(Boolean).join(', ')
        const metaLine = job.dates ? `${meta}  |  ${job.dates}` : meta
        if (metaLine) {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: metaLine, bold: true, color: '2E86AB', size: 20 })],
              spacing: { after: 80 },
            })
          )
        }

        job.bullets.filter(b => b.trim()).forEach(bullet => {
          children.push(
            new Paragraph({
              numbering: { reference: 'bullets', level: 0 },
              children: [new TextRun(bullet)],
            })
          )
        })

        if (i < validJobs.length - 1) {
          children.push(new Paragraph({ spacing: { after: 120 }, children: [new TextRun('')] }))
        }
      })

      children.push(new Paragraph({ spacing: { after: 160 }, children: [new TextRun('')] }))
    }
  }

  // ─── TECHNICAL SKILLS ─────────────────────────
  if (!skippedSteps.has('skills')) {
    const validSkills = skills.filter(s => s.category.trim() || s.skills.trim())
    if (validSkills.length > 0) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [new TextRun('TECHNICAL SKILLS')],
        })
      )

      const rows = validSkills.map((s, i) =>
        new TableRow({
          children: [
            new TableCell({
              borders,
              width: { size: 2340, type: WidthType.DXA },
              margins: { top: 50, bottom: 50, left: 80, right: 80 },
              shading: { fill: i % 2 === 0 ? 'F0F0F0' : 'FFFFFF', type: ShadingType.CLEAR },
              children: [new Paragraph({ children: [new TextRun({ text: s.category, bold: true })] })],
            }),
            new TableCell({
              borders,
              width: { size: 7020, type: WidthType.DXA },
              margins: { top: 50, bottom: 50, left: 80, right: 80 },
              children: [new Paragraph({ children: [new TextRun(s.skills)] })],
            }),
          ],
        })
      )

      children.push(
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [2340, 7020],
          rows,
        })
      )

      children.push(new Paragraph({ spacing: { after: 160 }, children: [new TextRun('')] }))
    }
  }

  // ─── CORE COMPETENCIES ────────────────────────
  if (!skippedSteps.has('competencies') && competencies.length > 0) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun('CORE COMPETENCIES')],
      }),
      new Paragraph({
        children: [new TextRun({ text: competencies.join(' • ') })],
        spacing: { after: 160 },
      })
    )
  }

  // ─── KEY ACHIEVEMENTS ─────────────────────────
  if (!skippedSteps.has('achievements')) {
    const validAchievements = achievements.filter(a => a.trim())
    if (validAchievements.length > 0) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [new TextRun('KEY ACHIEVEMENTS')],
        })
      )

      validAchievements.forEach(a => {
        children.push(
          new Paragraph({
            numbering: { reference: 'bullets', level: 0 },
            children: [new TextRun(a)],
          })
        )
      })

      children.push(new Paragraph({ spacing: { after: 160 }, children: [new TextRun('')] }))
    }
  }

  // ─── EDUCATION ────────────────────────────────
  if (!skippedSteps.has('education')) {
    const validEdu = education.filter(e => e.degree.trim() || e.institution.trim())
    if (validEdu.length > 0) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [new TextRun('EDUCATION')],
        })
      )

      validEdu.forEach(edu => {
        if (edu.degree) {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: edu.degree, bold: true })],
              spacing: { after: 0 },
            })
          )
        }
        if (edu.institution) {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: edu.institution, size: 20, color: '555555' })],
              spacing: { after: 0 },
            })
          )
        }
        if (edu.year) {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: edu.year, italics: true, color: '666666' })],
              spacing: { after: 120 },
            })
          )
        }
      })

      children.push(new Paragraph({ spacing: { after: 160 }, children: [new TextRun('')] }))
    }
  }

  // ─── CERTIFICATIONS ───────────────────────────
  if (!skippedSteps.has('certifications')) {
    const validCerts = certifications.filter(c => c.trim())
    if (validCerts.length > 0) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [new TextRun('CERTIFICATIONS')],
        })
      )

      validCerts.forEach(c => {
        children.push(
          new Paragraph({
            numbering: { reference: 'bullets', level: 0 },
            children: [new TextRun(c)],
          })
        )
      })
    }
  }

  // ─── BUILD DOCUMENT ───────────────────────────
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: 'Arial', size: 22 },
        },
      },
      paragraphStyles: [
        {
          id: 'Heading1',
          name: 'Heading 1',
          basedOn: 'Normal',
          next: 'Normal',
          quickFormat: true,
          run: { size: 28, bold: true, font: 'Arial', color: '1A3557' },
          paragraph: { spacing: { before: 200, after: 80 } },
        },
      ],
    },
    numbering: {
      config: [
        {
          reference: 'bullets',
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: '•',
              alignment: AlignmentType.LEFT,
              style: {
                paragraph: {
                  indent: { left: 720, hanging: 360 },
                },
              },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        children,
      },
    ],
  })

  // Generate and download
  const buffer = await Packer.toBlob(doc)
  const safeName = (fileName || 'My_Resume').replace(/[^a-zA-Z0-9_\- ]/g, '_')
  saveAs(buffer, `${safeName}.docx`)
}
