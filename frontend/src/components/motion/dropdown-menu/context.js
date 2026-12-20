"use client";;
import { createContext, useContext } from "react";

export const RootContext = createContext(null);

export function useRoot(component) {
  const context = useContext(RootContext);
  if (!context) throw new Error(`${component} must be used within <DropdownMenu>`);
  return context;
}

export const LevelContext = createContext(null);

export function useLevel(component) {
  const context = useContext(LevelContext);
  if (!context) {
    throw new Error(`${component} must be used within <DropdownMenuContent>`);
  }
  return context;
}
