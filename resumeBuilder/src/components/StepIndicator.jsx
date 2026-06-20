export default function StepIndicator({ steps, currentStep, skippedSteps, onStepClick }) {
  return (
    <div className="step-indicator">
      {steps.map((step, i) => {
        const isActive = i === currentStep
        const isCompleted = i < currentStep && !skippedSteps.has(step.id)
        const isSkipped = skippedSteps.has(step.id)

        let dotClass = 'step-dot'
        if (isActive) dotClass += ' active'
        else if (isCompleted) dotClass += ' completed'
        else if (isSkipped) dotClass += ' skipped'

        let lineClass = 'step-line'
        if (i < currentStep) lineClass += ' completed'
        else if (i === currentStep) lineClass += ' active'

        return (
          <span key={step.id} style={{ display: 'contents' }}>
            <button
              className={dotClass}
              onClick={() => onStepClick(i)}
              title={step.label}
            >
              {isCompleted ? '✓' : isSkipped ? '—' : i + 1}
            </button>
            {i < steps.length - 1 && <span className={lineClass} />}
          </span>
        )
      })}
    </div>
  )
}
