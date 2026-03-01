import type { RecommendationSnapshot } from "../lib/recommendationEngine";

interface RoadmapPreviewProps {
  snapshot: RecommendationSnapshot;
}

export function RoadmapPreview({ snapshot }: RoadmapPreviewProps) {
  const bestFit = snapshot.recommendations[0];

  return (
    <section className="card">
      <h2>Personalized Roadmap</h2>
      <p>
        <strong>Top Path:</strong> {bestFit.domain}
      </p>
      <ol>
        {snapshot.roadmap.map((milestone) => (
          <li key={milestone.timeline}>
            <strong>{milestone.timeline}:</strong> {milestone.action}
          </li>
        ))}
      </ol>
      <h3>Reality Check</h3>
      <ul>
        {snapshot.realityCheck.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  );
}
