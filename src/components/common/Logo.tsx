// Logo component for Ofixia app
// This file can be imported using: import { Logo } from '@/components/common/Logo';

import React from 'react';
import { View } from 'react-native';
import LogoIcon from '../../../assets/logo.svg';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'sm'
}) => {
  const logoSize = size === 'sm' ? 80 : size === 'lg' ? 140 : 120;
  const logoHeight = size === 'sm' ? 30 : size === 'lg' ? 50 : 40;
  const { isDark } = useTheme();

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <LogoIcon
        width={logoSize}
        height={logoHeight}
        fill={getColor('primary', isDark)}
      />
    </View>
  );
};
