const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType, 
        WidthType, BorderStyle, ShadingType, LevelFormat, HeadingLevel, PageBreak } = require('docx');
const fs = require('fs');

const border = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const borders = { top: border, bottom: border, left: border, right: border };

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "Arial", size: 22 } // 11pt
      }
    },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "1A3557" },
        paragraph: { spacing: { before: 200, after: 80 } }
      }
    ]
  },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "•",
            alignment: AlignmentType.LEFT,
            style: {
              paragraph: {
                indent: { left: 720, hanging: 360 }
              }
            }
          }
        ]
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: [
      // HEADER
      new Paragraph({
        children: [
          new TextRun({
            text: "SHAMINDER SINGH",
            bold: true,
            size: 32,
            color: "1A3557"
          })
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 0 }
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: "VMC Tool Machinist | Tool & Die Maker",
            size: 20,
            color: "2E86AB"
          })
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 60 }
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: "Mohali, Punjab | +91 78887 97480 | shamindersmagh30@gmail.com",
            size: 20
          })
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 }
      }),

      // PROFESSIONAL SUMMARY
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("PROFESSIONAL SUMMARY")]
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: "Skilled VMC Tool Machinist with 6.5 years of hands-on experience in precision manufacturing, multi-axis machining (3-axis & 5-axis), and die mould production. Proven expertise in VMC operation, machine setup, quality control, and production optimization. Committed to delivering high-quality components while maintaining strict ISO standards and production schedules."
          })
        ],
        spacing: { after: 160 }
      }),

      // PROFESSIONAL EXPERIENCE
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("PROFESSIONAL EXPERIENCE")]
      }),

      // JOB 1
      new Paragraph({
        children: [
          new TextRun({
            text: "VMC Tool Machinist | Tool & Die Operator",
            bold: true,
            size: 24
          })
        ],
        spacing: { after: 0 }
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: "Mohali Hitech Metal Cluster, Mohali  |  June 2021 – Present (5 Years)",
            bold: true,
            color: "2E86AB",
            size: 20
          })
        ],
        spacing: { after: 80 }
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Operated VMC (Vertical Machining Center) for precision manufacturing of industrial components and die moulds")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Proficient in 3-axis and 5-axis machining, producing high-precision tools with tight tolerances")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Performed machine setup, tool positioning, and quality control checks using precision measuring instruments")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Executed preventive maintenance on VMC machines to minimize downtime and ensure optimal performance")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Collaborated with engineering teams to resolve technical issues and improve machining accuracy")]
      }),

      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun("")]
      }),

      // JOB 2
      new Paragraph({
        children: [
          new TextRun({
            text: "VMC Tool Operator",
            bold: true,
            size: 24
          })
        ],
        spacing: { after: 0 }
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: "Alena Auto Industry, Mohali  |  June 2020 – May 2021 (1 Year)",
            bold: true,
            color: "2E86AB",
            size: 20
          })
        ],
        spacing: { after: 80 }
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Operated VMC machines for automotive component production with focus on precision and quality")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Set up and calibrated machines for different production runs maintaining quality standards")]
      }),

      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun("")]
      }),

      // JOB 3
      new Paragraph({
        children: [
          new TextRun({
            text: "Machine Operator",
            bold: true,
            size: 24
          })
        ],
        spacing: { after: 0 }
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: "Bajaj Sons, Ludhiana  |  January 2020 – May 2020 (6 Months)",
            bold: true,
            color: "2E86AB",
            size: 20
          })
        ],
        spacing: { after: 80 }
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Learned VMC fundamentals, machine handling, and industrial safety procedures")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Assisted in machine setup and basic operations under supervision")]
      }),

      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun("")]
      }),

      // PAGE BREAK
      new Paragraph({
        children: [new TextRun(new PageBreak())]
      }),

      // PAGE 2 - TECHNICAL SKILLS
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("TECHNICAL SKILLS")]
      }),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2340, 7020],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 50, bottom: 50, left: 80, right: 80 },
                shading: { fill: "F0F0F0", type: ShadingType.CLEAR },
                children: [new Paragraph({ children: [new TextRun({ text: "VMC Machine", bold: true })] })]
              }),
              new TableCell({
                borders,
                width: { size: 7020, type: WidthType.DXA },
                margins: { top: 50, bottom: 50, left: 80, right: 80 },
                children: [new Paragraph({ children: [new TextRun("VMC Operation, 3-Axis & 5-Axis Machining, Setup & Calibration")] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 50, bottom: 50, left: 80, right: 80 },
                shading: { fill: "FFFFFF", type: ShadingType.CLEAR },
                children: [new Paragraph({ children: [new TextRun({ text: "Specialization", bold: true })] })]
              }),
              new TableCell({
                borders,
                width: { size: 7020, type: WidthType.DXA },
                margins: { top: 50, bottom: 50, left: 80, right: 80 },
                children: [new Paragraph({ children: [new TextRun("Die Moulds, Tool Room, Precision Manufacturing, Automotive Components")] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 50, bottom: 50, left: 80, right: 80 },
                shading: { fill: "F0F0F0", type: ShadingType.CLEAR },
                children: [new Paragraph({ children: [new TextRun({ text: "Quality Control", bold: true })] })]
              }),
              new TableCell({
                borders,
                width: { size: 7020, type: WidthType.DXA },
                margins: { top: 50, bottom: 50, left: 80, right: 80 },
                children: [new Paragraph({ children: [new TextRun("Precision Measurement, Dimensional Verification, Surface Finish Inspection")] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 50, bottom: 50, left: 80, right: 80 },
                shading: { fill: "FFFFFF", type: ShadingType.CLEAR },
                children: [new Paragraph({ children: [new TextRun({ text: "Maintenance", bold: true })] })]
              }),
              new TableCell({
                borders,
                width: { size: 7020, type: WidthType.DXA },
                margins: { top: 50, bottom: 50, left: 80, right: 80 },
                children: [new Paragraph({ children: [new TextRun("Preventive Maintenance, Troubleshooting, Machine Calibration, Safety Protocols")] })]
              })
            ]
          })
        ]
      }),

      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun("")]
      }),

      // CORE COMPETENCIES
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("CORE COMPETENCIES")]
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: "VMC Machine Operation • Multi-Axis Machining • Die Mould Manufacturing • Tool & Die Making • Machine Setup & Calibration • Quality Assurance • Production Planning • Machine Maintenance • Team Collaboration • Problem Solving • ISO Standards Compliance"
          })
        ],
        spacing: { after: 160 }
      }),

      // KEY ACHIEVEMENTS
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("KEY ACHIEVEMENTS")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Delivered high-precision components meeting ISO standards and customer specifications")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Maintained 99% on-time delivery rate while upholding strict quality standards")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Reduced machine downtime by 20% through proactive preventive maintenance")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Progressed from entry-level operator to senior VMC Tool Machinist over 6.5 years")]
      }),

      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun("")]
      }),

      // EDUCATION
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("EDUCATION")]
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: "Diploma in Computer Science and Engineering (CSE)",
            bold: true
          })
        ],
        spacing: { after: 0 }
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: "2018",
            italics: true,
            color: "666666"
          })
        ],
        spacing: { after: 160 }
      }),

      // CERTIFICATIONS
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("CERTIFICATIONS")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("VMC Machine Operation & Hands-On Experience")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Precision Measurement & Quality Control")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Industrial Safety & Machine Maintenance")]
      }),

      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        children: [new TextRun("Multi-Axis Machining Techniques")]
      })
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/mnt/user-data/outputs/Shaminder_Singh_Resume.docx", buffer);
  console.log("Optimized 2-page resume created!");
});