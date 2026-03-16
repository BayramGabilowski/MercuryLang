import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { enrichRouter } from "./routes/enrich";
import { cardsRouter } from "./routes/cards";
import { authRouter } from "./routes/auth";

const app = express();
const PORT = process.env.PORT || 4000;

// ── Security middleware ──────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true,
}));
app.use(express.json());

// ── Rate limiting ────────────────────────────────────────────
// Protect the AI route — 30 enrichments per minute per IP
const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: { error: "Too many requests, please slow down." },
});

// ── Routes ───────────────────────────────────────────────────
app.use("/api/auth", authRouter);
app.use("/api/enrich", aiLimiter, enrichRouter);
app.use("/api/cards", cardsRouter);

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`MercuryLang backend running on port ${PORT}`);
});
