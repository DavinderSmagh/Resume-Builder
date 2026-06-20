export default function PersonalInfo({ data, onChange }) {
  const update = (field, value) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div>
      <div className="step-header">
        <h2>Personal Information</h2>
        <p>Let's start with your basic contact details.</p>
      </div>

      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g. John Doe"
          value={data.name}
          onChange={e => update('name', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Professional Title / Tagline</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g. Senior Software Engineer | Full Stack Developer"
          value={data.tagline}
          onChange={e => update('tagline', e.target.value)}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Mohali, Punjab"
            value={data.location}
            onChange={e => update('location', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            className="form-input"
            placeholder="e.g. +91 98765 43210"
            value={data.phone}
            onChange={e => update('phone', e.target.value)}
          />
        </div>
      </div>

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          className="form-input"
          placeholder="e.g. john@example.com"
          value={data.email}
          onChange={e => update('email', e.target.value)}
        />
      </div>
    </div>
  )
}
