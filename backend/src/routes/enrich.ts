import { Router, Request, Response } from "express";
import { enrichWord } from "../services/claude";
import { z } from "zod";

export const enrichRouter = Router();

const EnrichRequest = z.object({
  word: z.string().min(1).max(100).trim(),
});

enrichRouter.post("/", async (req: Request, res: Response) => {
  const parsed = EnrichRequest.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input", details: parsed.error.flatten() });
  }

  try {
    const result = await enrichWord(parsed.data.word);
    return res.json(result);
  } catch (err) {
    console.error("Claude API error:", err);
    return res.status(502).json({ error: "Failed to enrich word. Please try again." });
  }
});
