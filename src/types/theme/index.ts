// Theme types for Ofixia app
// This file can be imported using: import { ColorMode, ThemeColors } from '@/types/theme';

export type ColorMode = 'light' | 'dark' | 'system';

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  success: string;
  warning: string;
  error: string;
}

export interface ThemeToggleProps {
  size?: 'sm' | 'md' | 'lg';
}

export interface UseThemeReturn {
  isDark: boolean;
  isLoading: boolean;
  toggleTheme: () => void;
  setTheme: (dark: boolean) => void;
}

export type ColorModeValue<T> = T;
