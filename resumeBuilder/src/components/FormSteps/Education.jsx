export default function Education({ data, onChange }) {
  const addEdu = () => {
    onChange([...data, { degree: '', institution: '', year: '' }])
  }

  const removeEdu = (index) => {
    if (data.length <= 1) return
    onChange(data.filter((_, i) => i !== index))
  }

  const updateEdu = (index, field, value) => {
    const updated = data.map((e, i) =>
      i === index ? { ...e, [field]: value } : e
    )
    onChange(updated)
  }

  return (
    <div>
      <div className="step-header">
        <h2>Education</h2>
        <p>Add your educational qualifications.</p>
      </div>

      <div className="dynamic-list">
        {data.map((edu, i) => (
          <div className="dynamic-item" key={i}>
            <div className="dynamic-item-header">
              <h4>Education {i + 1}</h4>
              {data.length > 1 && (
                <button className="btn btn-danger" onClick={() => removeEdu(i)}>
                  Remove
                </button>
              )}
            </div>

            <div className="form-group">
              <label>Degree / Qualification</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. B.Tech in Computer Science"
                value={edu.degree}
                onChange={e => updateEdu(i, 'degree', e.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Institution</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Punjab Technical University"
                  value={edu.institution}
                  onChange={e => updateEdu(i, 'institution', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Year</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. 2018"
                  value={edu.year}
                  onChange={e => updateEdu(i, 'year', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}

        <button className="add-item-btn" onClick={addEdu}>
          + Add Another Education
        </button>
      </div>
    </div>
  )
}
