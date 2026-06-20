export default function TechnicalSkills({ data, onChange }) {
  const addSkill = () => {
    onChange([...data, { category: '', skills: '' }])
  }

  const removeSkill = (index) => {
    if (data.length <= 1) return
    onChange(data.filter((_, i) => i !== index))
  }

  const updateSkill = (index, field, value) => {
    const updated = data.map((s, i) =>
      i === index ? { ...s, [field]: value } : s
    )
    onChange(updated)
  }

  return (
    <div>
      <div className="step-header">
        <h2>Technical Skills</h2>
        <p>Organize your skills by category.</p>
      </div>

      <div className="dynamic-list">
        {data.map((skill, i) => (
          <div className="dynamic-item" key={i}>
            <div className="dynamic-item-header">
              <h4>Skill Category {i + 1}</h4>
              {data.length > 1 && (
                <button className="btn btn-danger" onClick={() => removeSkill(i)}>
                  Remove
                </button>
              )}
            </div>

            <div className="form-group">
              <label>Category Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Programming Languages"
                value={skill.category}
                onChange={e => updateSkill(i, 'category', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Skills (comma-separated)</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. JavaScript, Python, React, Node.js"
                value={skill.skills}
                onChange={e => updateSkill(i, 'skills', e.target.value)}
              />
            </div>
          </div>
        ))}

        <button className="add-item-btn" onClick={addSkill}>
          + Add Another Category
        </button>
      </div>
    </div>
  )
}
