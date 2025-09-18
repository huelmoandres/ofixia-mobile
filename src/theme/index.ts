// Theme configuration for Ofixia app
// This file can be imported using: import { theme } from '@/theme';

import { extendTheme, type ThemeConfig } from 'native-base';
import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { borderRadius } from './borderRadius';
import { shadows } from './shadows';

// Theme configuration
const config: ThemeConfig = {
  initialColorMode: 'system',
  useSystemColorMode: true,
};

// Extend the theme with our custom configuration
export const theme = extendTheme({
  config,
  colors,
  fontConfig: typography.fontConfig,
  fonts: typography.fonts,
  space: spacing,
  radii: borderRadius,
  shadows,
});

// Type augmentation for TypeScript
type CustomThemeType = typeof theme;

declare module 'native-base' {
  interface ICustomTheme extends CustomThemeType {}
}
