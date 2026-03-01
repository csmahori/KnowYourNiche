import type { RecommendationSnapshot } from "../lib/recommendationEngine";

interface DomainRecommendationsProps {
  snapshot: RecommendationSnapshot;
}

export function DomainRecommendations({ snapshot }: DomainRecommendationsProps) {
  return (
    <section className="card">
      <h2>Career & Industry Exploration</h2>
      {snapshot.recommendations.map((item) => (
        <article className="recommendation" key={item.domain}>
          <div className="space-between">
            <h3>{item.domain}</h3>
            <strong>{item.confidence}% match</strong>
          </div>
          <p>{item.summary}</p>
          <ul>
            <li>Salary Range: {item.salaryRange}</li>
            <li>Automation Risk: {item.automationRisk}</li>
            <li>Competition: {item.competition}</li>
            <li>Future Outlook: {item.futureOutlook}</li>
          </ul>
        </article>
      ))}
    </section>
  );
}
