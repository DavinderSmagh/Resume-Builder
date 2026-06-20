export default function WorkExperience({ data, onChange }) {
  const addJob = () => {
    onChange([...data, { title: '', company: '', location: '', dates: '', bullets: [''] }])
  }

  const removeJob = (index) => {
    if (data.length <= 1) return
    onChange(data.filter((_, i) => i !== index))
  }

  const updateJob = (index, field, value) => {
    const updated = data.map((job, i) =>
      i === index ? { ...job, [field]: value } : job
    )
    onChange(updated)
  }

  const addBullet = (jobIndex) => {
    const updated = data.map((job, i) =>
      i === jobIndex ? { ...job, bullets: [...job.bullets, ''] } : job
    )
    onChange(updated)
  }

  const removeBullet = (jobIndex, bulletIndex) => {
    const updated = data.map((job, i) =>
      i === jobIndex
        ? { ...job, bullets: job.bullets.filter((_, j) => j !== bulletIndex) }
        : job
    )
    onChange(updated)
  }

  const updateBullet = (jobIndex, bulletIndex, value) => {
    const updated = data.map((job, i) =>
      i === jobIndex
        ? { ...job, bullets: job.bullets.map((b, j) => (j === bulletIndex ? value : b)) }
        : job
    )
    onChange(updated)
  }

  return (
    <div>
      <div className="step-header">
        <h2>Work Experience</h2>
        <p>Add your professional experience, most recent first.</p>
      </div>

      <div className="dynamic-list">
        {data.map((job, i) => (
          <div className="dynamic-item" key={i}>
            <div className="dynamic-item-header">
              <h4>Position {i + 1}</h4>
              {data.length > 1 && (
                <button className="btn btn-danger" onClick={() => removeJob(i)}>
                  Remove
                </button>
              )}
            </div>

            <div className="form-group">
              <label>Job Title</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Senior Developer"
                value={job.title}
                onChange={e => updateJob(i, 'title', e.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Company</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Acme Corp"
                  value={job.company}
                  onChange={e => updateJob(i, 'company', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Bengaluru"
                  value={job.location}
                  onChange={e => updateJob(i, 'location', e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Duration</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. June 2021 – Present (3 Years)"
                value={job.dates}
                onChange={e => updateJob(i, 'dates', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Key Responsibilities / Achievements</label>
              <div className="bullet-list">
                {job.bullets.map((bullet, j) => (
                  <div className="bullet-item" key={j}>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Describe a responsibility or achievement..."
                      value={bullet}
                      onChange={e => updateBullet(i, j, e.target.value)}
                    />
                    {job.bullets.length > 1 && (
                      <button
                        className="bullet-remove"
                        onClick={() => removeBullet(i, j)}
                        title="Remove"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <button className="add-bullet-btn" onClick={() => addBullet(i)}>
                + Add bullet point
              </button>
            </div>
          </div>
        ))}

        <button className="add-item-btn" onClick={addJob}>
          + Add Another Position
        </button>
      </div>
    </div>
  )
}
