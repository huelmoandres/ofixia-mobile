// Color utility system for Ofixia app
// This file can be imported using: import { colors } from '@/utils/colors';

export const colors = {
  // Light mode colors
  light: {
    background: '#f9fafb',
    surface: '#ffffff',
    primary: '#3b82f6',
    primaryLight: '#60a5fa',
    text: '#1f2937',
    textSecondary: '#4b5563',
    textMuted: '#6b7280',
    border: '#e5e7eb',
    borderLight: '#f3f4f6',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    shadow: '#000000',
  },
  // Dark mode colors
  dark: {
    background: '#111827',
    surface: '#1f2937',
    primary: '#60a5fa',
    primaryLight: '#93c5fd',
    text: '#f9fafb',
    textSecondary: '#d1d5db',
    textMuted: '#9ca3af',
    border: '#374151',
    borderLight: '#4b5563',
    success: '#34d399',
    warning: '#fbbf24',
    error: '#f87171',
    shadow: '#000000',
  }
};

export const getColor = (colorKey: keyof typeof colors.light, isDark: boolean) => {
  return isDark ? colors.dark[colorKey] : colors.light[colorKey];
};
