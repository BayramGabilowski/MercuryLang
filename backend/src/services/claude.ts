import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// ── Response schema validation ───────────────────────────────
export const EnrichSchema = z.object({
  translations: z.object({
    en: z.string(),
    tr: z.string(),
  }),
  synonyms: z.object({
    en: z.array(z.string()),
    es: z.array(z.string()),
    de: z.array(z.string()),
    ru: z.array(z.string()),
  }),
  sentences: z.object({
    en: z.array(z.string()),
    es: z.array(z.string()),
    de: z.array(z.string()),
    ru: z.array(z.string()),
  }),
});

export type EnrichResult = z.infer<typeof EnrichSchema>;

export async function enrichWord(word: string): Promise<EnrichResult> {
  const message = await client.messages.create({
    model: "claude-3-5-haiku-20241022",   // Haiku: fast + cheap for this task
    max_tokens: 1024,
    system: `You are a multilingual vocabulary assistant. Always respond with valid JSON only — no markdown, no preamble.`,
    messages: [
      {
        role: "user",
        content: `For the word/phrase "${word}", return ONLY this JSON structure:
{
  "translations": {
    "en": "English translation or word itself if already English",
    "tr": "Turkish translation"
  },
  "synonyms": {
    "en": ["s1","s2","s3"],
    "es": ["s1","s2","s3"],
    "de": ["s1","s2","s3"],
    "ru": ["s1","s2","s3"]
  },
  "sentences": {
    "en": ["Natural sentence 1.", "Natural sentence 2."],
    "es": ["Oración 1.", "Oración 2."],
    "de": ["Satz 1.", "Satz 2."],
    "ru": ["Предложение 1.", "Предложение 2."]
  }
}`,
      },
    ],
  });

  const text = message.content
    .filter((b) => b.type === "text")
    .map((b) => (b as { type: "text"; text: string }).text)
    .join("");

  const clean = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(clean);
  return EnrichSchema.parse(parsed);
}
