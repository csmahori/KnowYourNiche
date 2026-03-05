export interface StudentInput {
  name: string;
  stream: string;
  grades: number;
  locationTier: string;
  financialConstraint: "Low" | "Moderate" | "High";
  interests: string[];
  strengths: string[];
  aspiration: "Stability" | "Entrepreneurship" | "High Income" | "Social Impact";
}

export interface DomainRecommendation {
  domain: string;
  confidence: number;
  summary: string;
  salaryRange: string;
  automationRisk: string;
  competition: string;
  futureOutlook: string;
}

export interface RoadmapMilestone {
  timeline: string;
  action: string;
}

export interface RecommendationSnapshot {
  recommendations: DomainRecommendation[];
  roadmap: RoadmapMilestone[];
  realityCheck: string[];
}

const domainMap: Record<string, Omit<DomainRecommendation, "confidence">> = {
  "Technology & AI": {
    domain: "Technology & AI",
    summary: "Strong fit for analytical learners with high long-term growth and global demand.",
    salaryRange: "$8k-$70k (entry-to-mid, region dependent)",
    automationRisk: "Low to Moderate",
    competition: "High",
    futureOutlook: "Very Strong"
  },
  "Digital Business": {
    domain: "Digital Business",
    summary: "Combines entrepreneurship, marketing, and product execution.",
    salaryRange: "$6k-$60k + upside",
    automationRisk: "Moderate",
    competition: "Medium",
    futureOutlook: "Strong"
  },
  "Design & Media": {
    domain: "Design & Media",
    summary: "Ideal for creative profiles with portfolio-driven opportunities.",
    salaryRange: "$5k-$45k",
    automationRisk: "Moderate to High",
    competition: "High",
    futureOutlook: "Moderate"
  }
};

export function calculateRecommendationSnapshot(input: StudentInput): RecommendationSnapshot {
  const techWeight =
    (input.interests.includes("Technology") ? 35 : 0) +
    (input.strengths.includes("Analytical") ? 25 : 0) +
    (input.grades >= 75 ? 20 : 10);

  const businessWeight =
    (input.interests.includes("Business") ? 35 : 10) +
    (input.strengths.includes("Leadership") ? 25 : 10) +
    (input.aspiration === "Entrepreneurship" ? 20 : 5);

  const designWeight =
    (input.interests.includes("Arts") ? 35 : 10) +
    (input.strengths.includes("Creative") ? 25 : 5) +
    (input.aspiration === "Social Impact" ? 15 : 10);

  const weighted: Array<[keyof typeof domainMap, number]> = [
    ["Technology & AI", techWeight],
    ["Digital Business", businessWeight],
    ["Design & Media", designWeight]
  ];

  const recommendations = weighted
    .sort((a, b) => b[1] - a[1])
    .map(([domain, weight]) => ({ ...domainMap[domain], confidence: Math.min(95, weight) }));

  const topDomain = recommendations[0].domain;

  const roadmap: RoadmapMilestone[] = [
    { timeline: "0-6 Months", action: `Build foundational skills for ${topDomain} and complete 2 guided projects.` },
    { timeline: "6-18 Months", action: "Take certification or diploma track + mentorship + internship." },
    { timeline: "18-36 Months", action: "Specialize, publish portfolio, and prepare for competitive entry opportunities." },
    { timeline: "3-5 Years", action: "Scale into leadership, niche expertise, or launch a micro-venture." }
  ];

  const realityCheck = [
    "Requires consistent weekly effort (8-12 hours beyond school/college).",
    "Financial planning is essential for premium coaching/certifications.",
    "Success probability improves sharply with portfolio + mentorship + internships.",
    "Avoid herd mentality by validating domain fit every 6 months."
  ];

  return { recommendations, roadmap, realityCheck };
}
