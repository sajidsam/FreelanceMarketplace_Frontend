import { create } from "zustand";

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("kajkori_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const useAuthStore = create((set) => ({
  user: getStoredUser(),
  setUser: (user) => {
    if (user) {
      localStorage.setItem("kajkori_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("kajkori_user");
    }
    window.dispatchEvent(new Event("auth-change"));
    set({ user });
  },
  syncFromStorage: () => set({ user: getStoredUser() }),
  clearUser: () => {
    localStorage.removeItem("kajkori_user");
    window.dispatchEvent(new Event("auth-change"));
    set({ user: null });
  },
}));
