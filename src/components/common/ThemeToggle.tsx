// Theme toggle component for Ofixia app
// This file can be imported using: import { ThemeToggle } from '@/components/common/ThemeToggle';

import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

interface ThemeToggleProps {
  size?: 'sm' | 'md' | 'lg';
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ size = 'sm' }) => {
  const { toggleTheme, isDark } = useTheme();

  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 24 : 20;

  return (
    <Pressable onPress={toggleTheme}>
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: getColor('borderLight', isDark),
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Ionicons
          name={isDark ? 'sunny' : 'moon'}
          size={iconSize}
          color={isDark ? getColor('warning', isDark) : getColor('textSecondary', isDark)}
        />
      </View>
    </Pressable>
  );
};
