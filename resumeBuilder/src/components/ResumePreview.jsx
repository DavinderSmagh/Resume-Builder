export default function ResumePreview({ data, skippedSteps }) {
  const { personal, summary, experience, skills, competencies, achievements, education, certifications } = data

  const hasContent = (val) => {
    if (Array.isArray(val)) return val.some(v => typeof v === 'string' ? v.trim() : Object.values(v).some(f => String(f).trim()))
    if (typeof val === 'string') return val.trim().length > 0
    if (typeof val === 'object') return Object.values(val).some(f => String(f).trim())
    return false
  }

  return (
    <div className="resume-paper">
      {/* Header */}
      <div className="resume-name">
        {personal.name || <span className="resume-empty">Your Name</span>}
      </div>
      {personal.tagline && (
        <div className="resume-tagline">{personal.tagline}</div>
      )}
      <div className="resume-contact">
        {[personal.location, personal.phone, personal.email].filter(Boolean).join(' | ') || (
          <span className="resume-empty">Location | Phone | Email</span>
        )}
      </div>

      {/* Professional Summary */}
      {!skippedSteps.has('summary') && (
        <>
          <div className="resume-section-title">Professional Summary</div>
          <div className="resume-summary">
            {summary || <span className="resume-empty">Write a brief professional summary...</span>}
          </div>
        </>
      )}

      {/* Work Experience */}
      {!skippedSteps.has('experience') && hasContent(experience) && (
        <>
          <div className="resume-section-title">Professional Experience</div>
          {experience.map((job, i) => (
            <div className="resume-job" key={i}>
              {job.title && <div className="resume-job-title">{job.title}</div>}
              {(job.company || job.location || job.dates) && (
                <div className="resume-job-meta">
                  {[job.company, job.location].filter(Boolean).join(', ')}
                  {job.dates && ` | ${job.dates}`}
                </div>
              )}
              {job.bullets.some(b => b.trim()) && (
                <ul className="resume-bullets">
                  {job.bullets.filter(b => b.trim()).map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </>
      )}

      {/* Technical Skills */}
      {!skippedSteps.has('skills') && skills.some(s => s.category.trim() || s.skills.trim()) && (
        <>
          <div className="resume-section-title">Technical Skills</div>
          <table className="resume-skills-table">
            <tbody>
              {skills.filter(s => s.category.trim() || s.skills.trim()).map((s, i) => (
                <tr key={i}>
                  <td className="skill-cat">{s.category}</td>
                  <td>{s.skills}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* Core Competencies */}
      {!skippedSteps.has('competencies') && competencies.length > 0 && (
        <>
          <div className="resume-section-title">Core Competencies</div>
          <div className="resume-competencies">
            {competencies.join(' • ')}
          </div>
        </>
      )}

      {/* Key Achievements */}
      {!skippedSteps.has('achievements') && achievements.some(a => a.trim()) && (
        <>
          <div className="resume-section-title">Key Achievements</div>
          <ul className="resume-bullets">
            {achievements.filter(a => a.trim()).map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </>
      )}

      {/* Education */}
      {!skippedSteps.has('education') && education.some(e => e.degree.trim() || e.institution.trim()) && (
        <>
          <div className="resume-section-title">Education</div>
          {education.filter(e => e.degree.trim() || e.institution.trim()).map((edu, i) => (
            <div key={i} style={{ marginBottom: 8 }}>
              <div className="resume-edu-title">{edu.degree}</div>
              {edu.institution && <div style={{ fontSize: 10, color: '#555' }}>{edu.institution}</div>}
              {edu.year && <div className="resume-edu-year">{edu.year}</div>}
            </div>
          ))}
        </>
      )}

      {/* Certifications */}
      {!skippedSteps.has('certifications') && certifications.some(c => c.trim()) && (
        <>
          <div className="resume-section-title">Certifications</div>
          <ul className="resume-bullets">
            {certifications.filter(c => c.trim()).map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
