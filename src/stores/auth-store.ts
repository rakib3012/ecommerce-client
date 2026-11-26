"use client";

import { create } from "zustand";
import type { User } from "@/lib/types/auth";

interface AuthSessionState {
  currentUser: User | null;
  accessToken: string | null;
  setSession: (user: User, accessToken: string) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthSessionState>((set) => ({
  currentUser: null,
  accessToken: null,
  setSession: (user, accessToken) =>
    set({
      currentUser: user,
      accessToken,
    }),
  clearSession: () =>
    set({
      currentUser: null,
      accessToken: null,
    }),
}));
