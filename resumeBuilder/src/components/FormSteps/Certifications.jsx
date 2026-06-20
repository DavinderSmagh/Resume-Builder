export default function Certifications({ data, onChange }) {
  const addCert = () => {
    onChange([...data, ''])
  }

  const removeCert = (index) => {
    if (data.length <= 1) return
    onChange(data.filter((_, i) => i !== index))
  }

  const updateCert = (index, value) => {
    onChange(data.map((c, i) => (i === index ? value : c)))
  }

  return (
    <div>
      <div className="step-header">
        <h2>Certifications</h2>
        <p>List any relevant certifications or training.</p>
      </div>

      <div className="bullet-list">
        {data.map((cert, i) => (
          <div className="bullet-item" key={i}>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. AWS Certified Solutions Architect"
              value={cert}
              onChange={e => updateCert(i, e.target.value)}
            />
            {data.length > 1 && (
              <button
                className="bullet-remove"
                onClick={() => removeCert(i)}
                title="Remove"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>

      <button className="add-bullet-btn" onClick={addCert}>
        + Add another certification
      </button>
    </div>
  )
}
