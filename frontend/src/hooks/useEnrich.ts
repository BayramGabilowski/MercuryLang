import { useMutation } from "@tanstack/react-query";
import { enrichWord, type EnrichResult } from "../lib/api";

export function useEnrich() {
  return useMutation<EnrichResult, Error, string>({
    mutationFn: enrichWord,
  });
}
