import { useState } from "react";
import { useEnrich } from "../hooks/useEnrich";
import { useCardsStore } from "../store/cards";
import { EnrichResult } from "../lib/api";
import { ResultCard } from "../components/cards/ResultCard";

export function AddWord() {
  const [word, setWord] = useState("");
  const [result, setResult] = useState<{ word: string; data: EnrichResult } | null>(null);
  const [saved, setSaved] = useState(false);
  const { mutate, isPending, error } = useEnrich();
  const saveCard = useCardsStore((s) => s.save);

  const handleEnrich = () => {
    if (!word.trim()) return;
    setSaved(false);
    setResult(null);
    mutate(word.trim(), {
      onSuccess: (data) => setResult({ word: word.trim(), data }),
    });
  };

  const handleSave = async () => {
    if (!result) return;
    await saveCard(result.word, result.data);
    setSaved(true);
    setWord("");
    setResult(null);
  };

  const handleClear = () => {
    setWord("");
    setResult(null);
    setSaved(false);
  };

  return (
    <div>
      <h1 className="font-serif text-4xl mb-1">
        Add a <em className="text-violet-400 not-italic">new word</em>
      </h1>
      <p className="text-sm text-zinc-500 font-mono mb-6">
        Any language → EN &amp; TR translations · synonyms &amp; sentences in EN, ES, DE, RU
      </p>

      {/* Input */}
      <div className="flex bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden mb-6 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20 transition-all">
        <input
          className="flex-1 bg-transparent px-4 py-3 text-lg font-serif text-zinc-100 outline-none placeholder:text-zinc-600"
          placeholder="resilience, Weltschmerz, тоска…"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleEnrich()}
          autoComplete="off"
          spellCheck={false}
        />
        <button
          onClick={handleEnrich}
          disabled={isPending || !word.trim()}
          className="px-6 bg-violet-600 hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-bold transition-colors flex items-center gap-2"
        >
          {isPending ? (
            <>
              <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              Working…
            </>
          ) : (
            "✦ Enrich"
          )}
        </button>
      </div>

      {/* States */}
      {isPending && (
        <div className="flex flex-col items-center gap-3 py-16 text-zinc-500 font-mono text-sm">
          <span className="w-8 h-8 border-2 border-zinc-700 border-t-violet-500 rounded-full animate-spin" />
          Enriching in 5 languages…
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm font-mono mb-4">
          ⚠ {error.message}
        </div>
      )}

      {saved && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-sm font-mono mb-4">
          ✓ Word saved to your flashcards.
        </div>
      )}

      {result && !saved && (
        <ResultCard
          word={result.word}
          data={result.data}
          onSave={handleSave}
          onClear={handleClear}
        />
      )}
    </div>
  );
}
