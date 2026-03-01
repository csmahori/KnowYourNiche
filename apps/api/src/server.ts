import cors from "cors";
import express from "express";
import { onboardingRouter } from "./routes/onboarding.routes.js";
import { recommendationRouter } from "./routes/recommendation.routes.js";
import { roadmapRouter } from "./routes/roadmap.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "Know Your Niche API" });
});

app.use("/api/onboarding", onboardingRouter);
app.use("/api/recommendations", recommendationRouter);
app.use("/api/roadmap", roadmapRouter);

const port = process.env.PORT ?? 4000;
app.listen(port, () => {
  console.log(`API running on port ${port}`);
});
