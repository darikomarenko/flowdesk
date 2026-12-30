import { create } from 'zustand';

export type Login = {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
};

export const useAuthStore = create<Login>()((set) => ({
  isAuthenticated: false,

  login: () => {
    set({ isAuthenticated: true });
  },

  logout: () => {
    set({ isAuthenticated: false });
  },
}));
