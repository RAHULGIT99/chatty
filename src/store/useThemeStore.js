import { create } from "zustand";

export const useThemeStore = create((set) => ({
  // Default to the Light theme when no user preference is stored
  theme: localStorage.getItem("chat-theme") || "autumn",
  setTheme: (theme) => {
    localStorage.setItem("chat-theme", theme);
    set({ theme });
  },
}));
