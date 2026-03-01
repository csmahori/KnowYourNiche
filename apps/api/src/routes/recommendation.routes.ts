import { Router } from "express";
import { generateRecommendations } from "../services/recommendation.service.js";

export const recommendationRouter = Router();

recommendationRouter.post("/generate", (req, res) => {
  const recommendations = generateRecommendations(req.body);
  return res.json({ recommendations });
});
