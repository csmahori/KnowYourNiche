import { Router } from "express";
import { generateRoadmap } from "../services/roadmap.service.js";

export const roadmapRouter = Router();

roadmapRouter.post("/generate", (req, res) => {
  const roadmap = generateRoadmap(req.body.topDomain ?? "Technology & AI");
  return res.json({ roadmap });
});
