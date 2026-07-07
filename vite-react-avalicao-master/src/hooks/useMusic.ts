import { useContext } from "react";
import { MusicContext } from "@/contexts/MusicContext";
import type { MusicContextType } from "@/types";

export function useMusic(): MusicContextType {
  const context = useContext(MusicContext);

  if (!context) {
    throw new Error("useMusic deve ser usado dentro de um <MusicProvider>");
  }

  return context;
}
