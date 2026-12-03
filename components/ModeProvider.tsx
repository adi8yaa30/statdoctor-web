"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Mode } from "@/lib/data";

const Ctx = createContext<{ mode: Mode; setMode: (m: Mode) => void } | null>(null);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("doctor");
  return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
}

export function useMode() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useMode must be used inside ModeProvider");
  return v;
}
