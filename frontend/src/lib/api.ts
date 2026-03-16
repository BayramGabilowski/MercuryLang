import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000",
  withCredentials: true,
});

// ── Types ────────────────────────────────────────────────────
export interface EnrichResult {
  translations: { en: string; tr: string };
  synonyms: Record<"en" | "es" | "de" | "ru", string[]>;
  sentences: Record<"en" | "es" | "de" | "ru", string[]>;
}

export interface Flashcard {
  id: string;
  word: string;
  data: EnrichResult;
  createdAt: string;
}

// ── API calls ────────────────────────────────────────────────
export const enrichWord = (word: string) =>
  api.post<EnrichResult>("/api/enrich", { word }).then((r) => r.data);

export const fetchCards = () =>
  api.get<Flashcard[]>("/api/cards").then((r) => r.data);

export const saveCard = (word: string, data: EnrichResult) =>
  api.post<Flashcard>("/api/cards", { word, data }).then((r) => r.data);

export const deleteCard = (id: string) =>
  api.delete(`/api/cards/${id}`).then((r) => r.data);
