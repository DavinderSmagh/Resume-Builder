export default function KeyAchievements({ data, onChange }) {
  const addAchievement = () => {
    onChange([...data, ''])
  }

  const removeAchievement = (index) => {
    if (data.length <= 1) return
    onChange(data.filter((_, i) => i !== index))
  }

  const updateAchievement = (index, value) => {
    onChange(data.map((a, i) => (i === index ? value : a)))
  }

  return (
    <div>
      <div className="step-header">
        <h2>Key Achievements</h2>
        <p>Highlight your most impactful accomplishments.</p>
      </div>

      <div className="bullet-list">
        {data.map((item, i) => (
          <div className="bullet-item" key={i}>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Increased team productivity by 30%..."
              value={item}
              onChange={e => updateAchievement(i, e.target.value)}
            />
            {data.length > 1 && (
              <button
                className="bullet-remove"
                onClick={() => removeAchievement(i)}
                title="Remove"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>

      <button className="add-bullet-btn" onClick={addAchievement}>
        + Add another achievement
      </button>
    </div>
  )
}
