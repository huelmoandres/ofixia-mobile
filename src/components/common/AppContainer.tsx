// App container component for Ofixia app
// This file can be imported using: import { AppContainer } from '@/components/common/AppContainer';

import React from 'react';
import { View, SafeAreaView } from 'react-native';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

interface AppContainerProps {
  children: React.ReactNode;
  style?: object;
  marginTop?: number;
  backgroundColor?: string;
}

export const AppContainer: React.FC<AppContainerProps> = ({
  children,
  style = {},
  marginTop = 8,
  backgroundColor,
}) => {
  const { isDark } = useTheme();

  const containerBackgroundColor = backgroundColor || getColor('background', isDark);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: containerBackgroundColor }}>
      <View
        style={{
          flex: 1,
          backgroundColor: containerBackgroundColor,
          marginTop,
          ...style,
        }}
      >
        {children}
      </View>
    </SafeAreaView>
  );
};
