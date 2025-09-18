// Bottom tab bar component for Ofixia app
// This file can be imported using: import { BottomTabBar } from '@/components/common/BottomTabBar';

import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

interface TabItem {
  key: string;
  title: string;
  icon: string;
  activeIcon?: string;
}

interface BottomTabBarProps {
  activeTab: string;
  onTabPress: (tabKey: string) => void;
  tabs: TabItem[];
  size?: 'sm' | 'md' | 'lg';
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onTabPress,
  tabs,
  size = 'sm'
}) => {
  const { isDark } = useTheme();

  const iconSize = size === 'sm' ? 20 : size === 'lg' ? 28 : 24;
  const fontSize = size === 'sm' ? 10 : size === 'lg' ? 14 : 12;
  const paddingVertical = size === 'sm' ? 8 : size === 'lg' ? 12 : 10;

  const handleTabPress = (tabKey: string): void => {
    onTabPress(tabKey);
  };

  return (
    <View
      style={{
        backgroundColor: getColor('surface', isDark),
        borderTopWidth: 1,
        borderTopColor: getColor('border', isDark),
        shadowColor: getColor('shadow', isDark),
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 8,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          paddingVertical,
          paddingHorizontal: 16,
        }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const iconName = isActive && tab.activeIcon ? tab.activeIcon : tab.icon;

          return (
            <TouchableOpacity
              key={tab.key}
              onPress={() => handleTabPress(tab.key)}
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
                paddingVertical: 4,
              }}
            >
              <Ionicons
                name={iconName as keyof typeof Ionicons.glyphMap}
                size={iconSize}
                color={isActive ? getColor('primary', isDark) : getColor('textMuted', isDark)}
              />
              <Text
                style={{
                  fontSize: fontSize,
                  fontWeight: isActive ? '600' : '400',
                  color: isActive ? getColor('primary', isDark) : getColor('textMuted', isDark),
                  marginTop: 2,
                  textAlign: 'center',
                }}
              >
                {tab.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
