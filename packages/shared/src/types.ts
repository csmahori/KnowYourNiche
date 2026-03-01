export interface StudentProfile {
  id: string;
  fullName: string;
  stream: "Science" | "Commerce" | "Arts";
  gradePercent: number;
  location: {
    country: string;
    state: string;
    city: string;
    locationType: "Village" | "Town" | "City";
  };
  socioEconomicLevel?: "Low" | "Middle" | "High";
  interests: string[];
  strengths: string[];
  aspirations: string[];
}

export interface Recommendation {
  domain: string;
  confidence: number;
  growthTrend: string;
  salaryRange: string;
  automationRisk: string;
  entryDifficulty: string;
  competitionIntensity: string;
  futureOutlook: string;
}
