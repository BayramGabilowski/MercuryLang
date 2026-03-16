import { create } from "zustand";
import type { Flashcard, EnrichResult } from "../lib/api";
import * as api from "../lib/api";

interface CardsStore {
  cards: Flashcard[];
  loading: boolean;
  fetch: () => Promise<void>;
  save: (word: string, data: EnrichResult) => Promise<void>;
  remove: (id: string) => Promise<void>;
}

export const useCardsStore = create<CardsStore>((set, get) => ({
  cards: [],
  loading: false,

  fetch: async () => {
    set({ loading: true });
    try {
      const cards = await api.fetchCards();
      set({ cards });
    } finally {
      set({ loading: false });
    }
  },

  save: async (word, data) => {
    const card = await api.saveCard(word, data);
    set({ cards: [card, ...get().cards] });
  },

  remove: async (id) => {
    await api.deleteCard(id);
    set({ cards: get().cards.filter((c) => c.id !== id) });
  },
}));
