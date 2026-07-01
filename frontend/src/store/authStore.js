import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      hydrated: false,
      setAuth: (user, accessToken, refreshToken) =>
        set({ user, accessToken, refreshToken, isAuthenticated: true, hydrated: true }),
      setAccessToken: (accessToken) => set({ accessToken }),
      logout: () =>
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          hydrated: true,
        }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: 'parksmart-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
      merge: (persistedState, currentState) => {
        if (currentState.isAuthenticated) {
          return { ...currentState, hydrated: true };
        }

        return {
          ...currentState,
          ...persistedState,
          hydrated: true,
        };
      },
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          state?.setHydrated?.();
          return;
        }

        state?.setHydrated?.();
      },
    }
  )
);
