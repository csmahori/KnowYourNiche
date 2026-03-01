# Know Your Niche - Intelligent Career Guidance Platform

A full-stack starter architecture for a highly interactive, AI-ready career guidance platform focused on students after school completion.

## Product Vision

The platform helps students and guardians choose realistic and informed career paths by combining:
- Smart onboarding
- AI-based interest discovery
- Career exploration with market data
- Personalized roadmaps
- Reality checks and entrepreneurship options

## Project Structure

```text
.
├── apps
│   ├── api
│   │   └── src
│   │       ├── routes
│   │       ├── services
│   │       └── server.ts
│   └── web
│       └── src
│           ├── components
│           ├── lib
│           ├── pages
│           └── styles
├── database
│   └── schema.sql
├── packages
│   └── shared
│       └── src
│           └── types.ts
└── README.md
```

## UX/Design System (Web)

- Modern dark-gradient UI and card-based layout
- Gamified progress tracker with milestone chips
- Interactive onboarding with multi-select chips
- Dynamic recommendation cards and roadmap preview
- Animated hero entry and smooth progress transitions

Key files:
- `apps/web/src/pages/App.tsx`
- `apps/web/src/components/*`
- `apps/web/src/styles/app.css`

## Backend API Design

### Routes

- `GET /health`
- `POST /api/onboarding/submit` - capture structured student profile
- `POST /api/recommendations/generate` - generate ranked career domains
- `POST /api/roadmap/generate` - generate 1/3/5 year roadmap + reality check

Key files:
- `apps/api/src/server.ts`
- `apps/api/src/routes/*.ts`
- `apps/api/src/services/*.ts`

## Example Recommendation Logic

The sample logic scores domains by combining:
- interests (high weight)
- strengths (high weight)
- academic readiness (grades)

Returned output includes:
- confidence
- entry difficulty
- automation risk
- future outlook

See:
- `apps/api/src/services/recommendation.service.ts`
- `apps/web/src/lib/recommendationEngine.ts`

## Example Roadmap Logic

Roadmaps include:
- 0-6 months foundation
- 6-18 months guided depth
- 18-36 months specialization
- 3-5 years scaling strategy

Also includes reality-check outputs for effort, investment, and dropout risk.

See:
- `apps/api/src/services/roadmap.service.ts`
- `apps/web/src/components/RoadmapPreview.tsx`

## Database Schema

PostgreSQL schema provided in `database/schema.sql` with tables for:
- users and auth linkage
- student profiles
- interests
- generated recommendations
- generated roadmaps

## Future AI Expansion Points

- Plug in adaptive questionnaire engine using LLM prompts and decision trees.
- Add embeddings-based similarity for career matching.
- Add labor market APIs for regional trend/salary accuracy.
- Add scholarship and government scheme recommender.

## Run (after installing dependencies)

```bash
npm install
npm run dev:api
npm run dev:web
```

## Security and Scalability Notes

- Add JWT/refresh-token auth in API middleware.
- Add rate-limits and request validation hardening.
- Move recommendation logic into versioned strategy modules.
- Use message queues for long-running AI recommendation tasks.
