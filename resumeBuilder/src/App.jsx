import { useState } from 'react'
import StepIndicator from './components/StepIndicator'
import ResumePreview from './components/ResumePreview'
import PersonalInfo from './components/FormSteps/PersonalInfo'
import ProfessionalSummary from './components/FormSteps/ProfessionalSummary'
import WorkExperience from './components/FormSteps/WorkExperience'
import TechnicalSkills from './components/FormSteps/TechnicalSkills'
import CoreCompetencies from './components/FormSteps/CoreCompetencies'
import KeyAchievements from './components/FormSteps/KeyAchievements'
import Education from './components/FormSteps/Education'
import Certifications from './components/FormSteps/Certifications'
import { generateResume } from './utils/generateResume'

const STEPS = [
  { id: 'personal', label: 'Personal', required: true },
  { id: 'summary', label: 'Summary', required: false },
  { id: 'experience', label: 'Experience', required: false },
  { id: 'skills', label: 'Skills', required: false },
  { id: 'competencies', label: 'Competencies', required: false },
  { id: 'achievements', label: 'Achievements', required: false },
  { id: 'education', label: 'Education', required: false },
  { id: 'certifications', label: 'Certifications', required: false },
]

const INITIAL_DATA = {
  personal: {
    name: '',
    tagline: '',
    location: '',
    phone: '',
    email: '',
  },
  summary: '',
  experience: [
    {
      title: '',
      company: '',
      location: '',
      dates: '',
      bullets: [''],
    },
  ],
  skills: [
    { category: '', skills: '' },
  ],
  competencies: [],
  achievements: [''],
  education: [
    { degree: '', institution: '', year: '' },
  ],
  certifications: [''],
  fileName: 'My_Resume',
}

export default function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState(INITIAL_DATA)
  const [skippedSteps, setSkippedSteps] = useState(new Set())
  const [showPreview, setShowPreview] = useState(true)

  const updateField = (section, value) => {
    setFormData(prev => ({ ...prev, [section]: value }))
  }

  const goNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1)
      // Remove from skipped if user came back and filled it
      setSkippedSteps(prev => {
        const next = new Set(prev)
        next.delete(STEPS[currentStep].id)
        return next
      })
    }
  }

  const goPrev = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1)
  }

  const skipStep = () => {
    setSkippedSteps(prev => new Set([...prev, STEPS[currentStep].id]))
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const goToStep = (index) => {
    setCurrentStep(index)
  }

  const handleGenerate = () => {
    generateResume(formData, skippedSteps)
  }

  const isLastStep = currentStep === STEPS.length - 1
  const currentStepData = STEPS[currentStep]

  const renderStep = () => {
    switch (currentStepData.id) {
      case 'personal':
        return <PersonalInfo data={formData.personal} onChange={val => updateField('personal', val)} />
      case 'summary':
        return <ProfessionalSummary data={formData.summary} onChange={val => updateField('summary', val)} />
      case 'experience':
        return <WorkExperience data={formData.experience} onChange={val => updateField('experience', val)} />
      case 'skills':
        return <TechnicalSkills data={formData.skills} onChange={val => updateField('skills', val)} />
      case 'competencies':
        return <CoreCompetencies data={formData.competencies} onChange={val => updateField('competencies', val)} />
      case 'achievements':
        return <KeyAchievements data={formData.achievements} onChange={val => updateField('achievements', val)} />
      case 'education':
        return <Education data={formData.education} onChange={val => updateField('education', val)} />
      case 'certifications':
        return <Certifications data={formData.certifications} onChange={val => updateField('certifications', val)} />
      default:
        return null
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-logo">
          <div className="app-logo-icon">R</div>
          <h1>Resume<span>Builder</span></h1>
        </div>
      </header>

      <div className="app-main">
        <div className="form-panel">
          <div style={{ paddingTop: '24px' }}>
            <StepIndicator
              steps={STEPS}
              currentStep={currentStep}
              skippedSteps={skippedSteps}
              onStepClick={goToStep}
            />
          </div>

          <button
            className="preview-toggle"
            onClick={() => setShowPreview(p => !p)}
          >
            {showPreview ? '◉' : '○'} {showPreview ? 'Hide' : 'Show'} Preview
          </button>

          <div className="form-panel-content">
            {renderStep()}

            {/* Filename + Generate on last step */}
            {isLastStep && (
              <div className="generate-section">
                <div className="filename-group" style={{ textAlign: 'left', marginTop: 0, marginBottom: 28 }}>
                  <label>Document Filename</label>
                  <div className="filename-input-row">
                    <input
                      type="text"
                      className="form-input"
                      value={formData.fileName}
                      onChange={e => updateField('fileName', e.target.value)}
                      placeholder="My_Resume"
                    />
                    <span className="filename-ext">.docx</span>
                  </div>
                </div>
                <button className="btn btn-success" onClick={handleGenerate}>
                  ⬇ Generate &amp; Download Resume
                </button>
              </div>
            )}
          </div>

          <div className="form-panel-footer">
            <button
              className="btn btn-secondary"
              onClick={goPrev}
              disabled={currentStep === 0}
              style={{ opacity: currentStep === 0 ? 0.4 : 1 }}
            >
              ← Back
            </button>
            <div className="btn-group-right">
              {!currentStepData.required && !isLastStep && (
                <button className="btn btn-skip" onClick={skipStep}>
                  Skip this section
                </button>
              )}
              {!isLastStep && (
                <button className="btn btn-primary" onClick={goNext}>
                  Next →
                </button>
              )}
            </div>
          </div>
        </div>

        <div className={`preview-panel ${!showPreview ? 'hidden-mobile' : ''}`}>
          <ResumePreview data={formData} skippedSteps={skippedSteps} />
        </div>
      </div>
    </div>
  )
}
