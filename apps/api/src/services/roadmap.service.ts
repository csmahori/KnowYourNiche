export function generateRoadmap(topDomain: string) {
  return {
    topDomain,
    oneYearPlan: [
      "Complete foundational coursework and communication skill modules",
      "Build at least 2 portfolio-ready mini projects",
      "Identify and apply for scholarships or lower-cost options"
    ],
    threeYearPlan: [
      "Pursue degree/certification with internship exposure",
      "Build niche specialization aligned to market demand",
      "Start side-income pilot (freelance, tutoring, digital product)"
    ],
    fiveYearPlan: [
      "Transition to role with measurable impact and strong growth",
      "Develop leadership or entrepreneurship capability",
      "Reassess market saturation and upskill in AI-augmented workflows"
    ],
    realityCheck: {
      effortLevel: "High consistency required",
      investment: "Moderate to High",
      dropoutRisk: "Medium without mentoring",
      successProbability: "40-75% depending on execution discipline"
    }
  };
}
