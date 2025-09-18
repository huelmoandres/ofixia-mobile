// UI store for Ofixia app
// This file can be imported using: import { useUIStore } from '@/store/ui';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UIState {
  isSidebarVisible: boolean;
  themeMode: 'light' | 'dark' | 'system';
}

interface UIActions {
  toggleSidebar: () => void;
  closeSidebar: () => void;
  openSidebar: () => void;
  setThemeMode: (mode: 'light' | 'dark' | 'system') => void;
}

interface UIStore extends UIState, UIActions {}

export const useUIStore = create<UIStore>()(
  persist(
    (set, get) => ({
      // State
      isSidebarVisible: false,
      themeMode: 'light', // Default to light mode

      // Actions
      toggleSidebar: () => {
        set((state) => ({ isSidebarVisible: !state.isSidebarVisible }));
      },

      closeSidebar: () => {
        set({ isSidebarVisible: false });
      },

      openSidebar: () => {
        set({ isSidebarVisible: true });
      },

      setThemeMode: (mode) => {
        set({ themeMode: mode });
      },
    }),
    {
      name: 'ui-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ themeMode: state.themeMode }),
      onRehydrateStorage: () => (state) => {
        // This ensures the theme is properly loaded from storage
        if (state) {
          // Theme loaded successfully from storage
        }
      },
    }
  )
);
