interface InputPayload {
  interests?: string[];
  strengths?: string[];
  grades?: number;
}

export function generateRecommendations(payload: InputPayload) {
  const interests = payload.interests ?? [];
  const strengths = payload.strengths ?? [];
  const grades = payload.grades ?? 0;

  const scores = [
    {
      domain: "Technology & AI",
      score: (interests.includes("Technology") ? 35 : 15) + (strengths.includes("Analytical") ? 30 : 10) + (grades > 75 ? 20 : 10),
      entryDifficulty: "Medium-High",
      automationRisk: "Low"
    },
    {
      domain: "Healthcare & Life Sciences",
      score: (interests.includes("Healthcare") ? 35 : 10) + (strengths.includes("Discipline") ? 25 : 10) + (grades > 80 ? 20 : 10),
      entryDifficulty: "High",
      automationRisk: "Low"
    },
    {
      domain: "Creative Digital Media",
      score: (interests.includes("Arts") ? 35 : 10) + (strengths.includes("Creative") ? 25 : 10) + (grades > 60 ? 15 : 8),
      entryDifficulty: "Medium",
      automationRisk: "Moderate"
    }
  ];

  return scores
    .sort((a, b) => b.score - a.score)
    .map((item) => ({
      ...item,
      confidence: Math.min(95, item.score),
      futureOutlook: item.domain === "Creative Digital Media" ? "Moderate" : "Strong"
    }));
}
