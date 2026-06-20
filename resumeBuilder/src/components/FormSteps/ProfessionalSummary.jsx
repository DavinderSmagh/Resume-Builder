export default function ProfessionalSummary({ data, onChange }) {
  return (
    <div>
      <div className="step-header">
        <h2>Professional Summary</h2>
        <p>Write a brief paragraph highlighting your experience and strengths.</p>
      </div>

      <div className="form-group">
        <label>Summary</label>
        <textarea
          className="form-textarea"
          placeholder="e.g. Skilled software engineer with 5+ years of experience in building scalable web applications..."
          value={data}
          onChange={e => onChange(e.target.value)}
          rows={6}
        />
      </div>
    </div>
  )
}
