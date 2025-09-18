// Theme hook for Ofixia app
// This file can be imported using: import { useTheme } from '@/hooks/theme/useTheme';

import { useUIStore } from '@/store/ui';

export const useTheme = () => {
  const { themeMode, setThemeMode } = useUIStore();
  
  // Convert themeMode to boolean for isDark
  const isDark = themeMode === 'dark';
  const isLoading = false; // Zustand handles loading automatically

  const toggleTheme = (): void => {
    const newMode = isDark ? 'light' : 'dark';
    setThemeMode(newMode);
  };

  const setTheme = (dark: boolean): void => {
    setThemeMode(dark ? 'dark' : 'light');
  };

  return {
    isDark,
    isLoading,
    toggleTheme,
    setTheme,
  };
};
