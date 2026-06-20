import { useState } from 'react'

export default function CoreCompetencies({ data, onChange }) {
  const [input, setInput] = useState('')

  const addTag = () => {
    const trimmed = input.trim()
    if (trimmed && !data.includes(trimmed)) {
      onChange([...data, trimmed])
      setInput('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addTag()
    }
  }

  const removeTag = (index) => {
    onChange(data.filter((_, i) => i !== index))
  }

  return (
    <div>
      <div className="step-header">
        <h2>Core Competencies</h2>
        <p>Add keywords that highlight your key strengths.</p>
      </div>

      {data.length > 0 && (
        <div className="tags-container">
          {data.map((tag, i) => (
            <span className="tag" key={i}>
              {tag}
              <button className="tag-remove" onClick={() => removeTag(i)}>×</button>
            </span>
          ))}
        </div>
      )}

      <div className="tag-input-row">
        <input
          type="text"
          className="form-input"
          placeholder="Type a competency and press Enter..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn btn-primary" onClick={addTag} style={{ flexShrink: 0 }}>
          Add
        </button>
      </div>
    </div>
  )
}
