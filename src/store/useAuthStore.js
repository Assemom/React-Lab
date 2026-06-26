import { create } from 'zustand';

export const useAuthStore = create((set, get) => ({
  user: null,
  users: [],

  register: (name, email, password) => {
    const { users } = get();
    const exists = users.find((u) => u.email === email);
    if (exists) return false;

    const newUser = { name, email, password };
    set({ users: [...users, newUser], user: newUser });
    return true;
  },

  login: (email, password) => {
    const { users } = get();
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) return false;

    set({ user: found });
    return true;
  },

  logout: () => {
    set({ user: null });
  },
}));
