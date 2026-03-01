import { useMemo, useState } from "react";
import { ProgressTracker } from "../components/ProgressTracker";
import { OnboardingForm } from "../components/OnboardingForm";
import { DomainRecommendations } from "../components/DomainRecommendations";
import { RoadmapPreview } from "../components/RoadmapPreview";
import { calculateRecommendationSnapshot, type StudentInput } from "../lib/recommendationEngine";

const initialState: StudentInput = {
  name: "",
  stream: "Science",
  grades: 78,
  locationTier: "Tier-2 City",
  financialConstraint: "Moderate",
  interests: ["Technology"],
  strengths: ["Analytical"],
  aspiration: "Stability"
};

export function App() {
  const [formData, setFormData] = useState<StudentInput>(initialState);
  const [step, setStep] = useState(1);

  const recommendationSnapshot = useMemo(
    () => calculateRecommendationSnapshot(formData),
    [formData]
  );

  return (
    <div className="app-shell">
      <header className="hero">
        <h1>Know Your Niche</h1>
        <p>
          Discover realistic, future-ready career paths with guided milestones, market insight,
          and personalized action plans.
        </p>
      </header>

      <ProgressTracker currentStep={step} steps={["Profile", "Discovery", "Roadmap", "Reality Check"]} />

      <main className="grid-layout">
        <OnboardingForm
          data={formData}
          onChange={setFormData}
          onAdvance={() => setStep((current) => Math.min(current + 1, 4))}
        />
        <DomainRecommendations snapshot={recommendationSnapshot} />
        <RoadmapPreview snapshot={recommendationSnapshot} />
      </main>
    </div>
  );
}
