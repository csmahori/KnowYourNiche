interface ProgressTrackerProps {
  currentStep: number;
  steps: string[];
}

export function ProgressTracker({ currentStep, steps }: ProgressTrackerProps) {
  const progressPercent = Math.round((currentStep / steps.length) * 100);

  return (
    <section className="card">
      <div className="space-between">
        <h2>Journey Progress</h2>
        <span>{progressPercent}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-bar" style={{ width: `${progressPercent}%` }} />
      </div>
      <div className="chip-row">
        {steps.map((step, index) => (
          <span key={step} className={`chip ${index + 1 <= currentStep ? "active" : ""}`}>
            {step}
          </span>
        ))}
      </div>
    </section>
  );
}
