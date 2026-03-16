import { Router, Request, Response } from "express";
import { prisma } from "../db/client";
import { z } from "zod";

export const cardsRouter = Router();

// GET /api/cards — list all cards for a user
cardsRouter.get("/", async (req: Request, res: Response) => {
  // TODO: replace with real user ID from auth session
  const userId = req.headers["x-user-id"] as string || "anonymous";

  const cards = await prisma.flashcard.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
  return res.json(cards);
});

// POST /api/cards — save a new card
const SaveCardSchema = z.object({
  word: z.string().min(1).max(100),
  data: z.object({
    translations: z.object({ en: z.string(), tr: z.string() }),
    synonyms: z.record(z.array(z.string())),
    sentences: z.record(z.array(z.string())),
  }),
});

cardsRouter.post("/", async (req: Request, res: Response) => {
  const parsed = SaveCardSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid card data" });

  const userId = req.headers["x-user-id"] as string || "anonymous";

  const existing = await prisma.flashcard.findFirst({
    where: { userId, word: { equals: parsed.data.word, mode: "insensitive" } },
  });
  if (existing) return res.status(409).json({ error: "Word already saved" });

  const card = await prisma.flashcard.create({
    data: { userId, word: parsed.data.word, data: parsed.data.data },
  });
  return res.status(201).json(card);
});

// DELETE /api/cards/:id — delete a card
cardsRouter.delete("/:id", async (req: Request, res: Response) => {
  const userId = req.headers["x-user-id"] as string || "anonymous";
  await prisma.flashcard.deleteMany({
    where: { id: req.params.id, userId },
  });
  return res.json({ success: true });
});
