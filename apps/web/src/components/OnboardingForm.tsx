import type { StudentInput } from "../lib/recommendationEngine";

interface OnboardingFormProps {
  data: StudentInput;
  onChange: (next: StudentInput) => void;
  onAdvance: () => void;
}

const interestOptions = ["Technology", "Arts", "Business", "Research", "Sports", "Healthcare"];
const strengthOptions = ["Logical", "Creative", "Communication", "Analytical", "Leadership"];

export function OnboardingForm({ data, onChange, onAdvance }: OnboardingFormProps) {
  const toggleArrayValue = (values: string[], item: string) =>
    values.includes(item) ? values.filter((value) => value !== item) : [...values, item];

  return (
    <section className="card">
      <h2>Smart Onboarding</h2>
      <label>
        Name
        <input value={data.name} onChange={(event) => onChange({ ...data, name: event.target.value })} />
      </label>

      <label>
        Stream
        <select value={data.stream} onChange={(event) => onChange({ ...data, stream: event.target.value })}>
          <option>Science</option>
          <option>Commerce</option>
          <option>Arts</option>
        </select>
      </label>

      <label>
        Average Grade (%)
        <input
          type="number"
          value={data.grades}
          onChange={(event) => onChange({ ...data, grades: Number(event.target.value) })}
        />
      </label>

      <fieldset>
        <legend>Interests</legend>
        <div className="chip-row">
          {interestOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={`chip-button ${data.interests.includes(option) ? "active" : ""}`}
              onClick={() => onChange({ ...data, interests: toggleArrayValue(data.interests, option) })}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Strengths</legend>
        <div className="chip-row">
          {strengthOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={`chip-button ${data.strengths.includes(option) ? "active" : ""}`}
              onClick={() => onChange({ ...data, strengths: toggleArrayValue(data.strengths, option) })}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <button className="primary" type="button" onClick={onAdvance}>
        Continue to Discovery
      </button>
    </section>
  );
}
