"use client";

import { create } from "zustand";
import type { AuthenticatedUser } from "@/lib/types/auth";

interface AuthSessionState {
  currentUser: AuthenticatedUser | null;
  setUser: (user: AuthenticatedUser | null) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthSessionState>((set) => ({
  currentUser: null,
  setUser: (user) => set({ currentUser: user }),
  clearSession: () => set({ currentUser: null }),
}));
