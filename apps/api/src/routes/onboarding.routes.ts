import { Router } from "express";
import { z } from "zod";

const onboardingSchema = z.object({
  studentId: z.string().uuid(),
  academicStream: z.enum(["Science", "Commerce", "Arts"]),
  grades: z.number().min(0).max(100),
  location: z.object({
    country: z.string(),
    state: z.string(),
    city: z.string()
  }),
  interests: z.array(z.string()).min(1),
  strengths: z.array(z.string()).min(1),
  aspiration: z.string()
});

export const onboardingRouter = Router();

onboardingRouter.post("/submit", (req, res) => {
  const parsed = onboardingSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  return res.status(201).json({
    message: "Onboarding profile captured",
    profile: parsed.data
  });
});
