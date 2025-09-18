// Header component for Ofixia app
// This file can be imported using: import { Header } from '@/components/common/Header';

import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { useUIStore } from '@/store/ui';
import { getColor } from '@/utils/colors';
import { Logo } from '@/components/common/Logo';
import { useAuthStore } from '@/store/auth';
import { Text, Image } from 'react-native';

interface HeaderProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Header: React.FC<HeaderProps> = ({
  size = 'sm'
}) => {
  const { isDark } = useTheme();
  const { openSidebar } = useUIStore();
  const { isAuthenticated, user } = useAuthStore();

  const iconSize = size === 'sm' ? 22 : size === 'lg' ? 28 : 24;
  const logoSize = size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md';

  const handleMenuPress = (): void => {
    openSidebar();
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: getColor('surface', isDark),
        borderBottomWidth: 1,
        borderBottomColor: getColor('border', isDark),
      }}
    >
      {/* Logo */}
      <Logo size={logoSize} />

      {/* Menu Icon or User Avatar */}
      <TouchableOpacity
        onPress={handleMenuPress}
        style={{
          padding: 6,
          borderRadius: 18,
          justifyContent: 'center',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: getColor('border', isDark),
          backgroundColor: getColor('surface', isDark),
        }}
        activeOpacity={0.7}
      >
        {isAuthenticated ? (
          <Ionicons
            name="person-circle"
            size={iconSize + 2}
            color={getColor('textSecondary', isDark)}
          />
        ) : (
          <Ionicons
            name="menu"
            size={iconSize}
            color={getColor('textSecondary', isDark)}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};
