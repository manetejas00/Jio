"use client";

import { createContext, useContext } from "react";
import type { ModalRequest } from "./modalRegistry";

export const ModalContext = createContext<{
  open: (request: ModalRequest, trigger?: HTMLElement) => void;
  close: () => void;
} | null>(null);
export function useModals() {
  const context = useContext(ModalContext);
  if (!context) throw new Error("Modal controls must be inside ModalProvider");
  return context;
}
