import { create } from 'zustand';

const useStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  role: null, // 'student' | 'admin' | 'superadmin'
  isDarkMode: true,
  setUser: (user, role) => set({ user, isAuthenticated: true, role }),
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, isAuthenticated: false, role: null });
  },
  toggleDarkMode: () => {}, // Disabled
}));

export default useStore;

