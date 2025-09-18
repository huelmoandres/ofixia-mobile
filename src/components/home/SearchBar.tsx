// Search bar component for Ofixia app
// This file can be imported using: import { SearchBar } from '@/components/home/SearchBar';

import React, { useRef } from 'react';
import { View, Text, TextInput, Keyboard, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SearchBarProps } from '@/types/home';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Buscar proveedores...',
  value = '',
  onPress,
  onSearch,
  onSubmit,
  size = 'sm'
}) => {
  const fontSize = size === 'sm' ? 14 : size === 'lg' ? 16 : 15;
  const { isDark } = useTheme();
  const textInputRef = useRef<TextInput>(null);

  const handlePress = (): void => {
    if (onPress) {
      onPress();
    }
  };

  const handleTextChange = (text: string): void => {
    if (onSearch) {
      onSearch(text);
    }
  };

  const handleSubmit = (): void => {
    if (onSubmit) {
      onSubmit();
    }
    Keyboard.dismiss();
  };

  const handleFocus = (): void => {
    // Focus handler
  };

  const handleBlur = (): void => {
    // Blur handler
  };

  // If onSearch is provided, render as input
  if (onSearch) {
    return (
      <View
        style={{
          backgroundColor: getColor('surface', isDark),
          borderWidth: 1,
          borderColor: getColor('border', isDark),
          borderRadius: 8,
          shadowColor: getColor('shadow', isDark),
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 2,
          elevation: 2,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 }}>
          <Ionicons
            name="search"
            size={size === 'sm' ? 16 : size === 'lg' ? 20 : 18}
            color={getColor('textMuted', isDark)}
            style={{ marginRight: 8 }}
          />
          <TextInput
            ref={textInputRef}
            style={{
              fontSize: fontSize,
              color: getColor('text', isDark),
              flex: 1,
              paddingVertical: 8,
              paddingHorizontal: 0,
              minHeight: 24,
            }}
            placeholder={placeholder}
            placeholderTextColor={getColor('textMuted', isDark)}
            value={value}
            onChangeText={handleTextChange}
            onSubmitEditing={handleSubmit}
            onFocus={handleFocus}
            onBlur={handleBlur}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="off"
            clearButtonMode="while-editing"
            enablesReturnKeyAutomatically={true}
            blurOnSubmit={false}
            keyboardType="default"
            textContentType="none"
            editable={true}
            selectTextOnFocus={false}
          />
          <TouchableOpacity
            onPress={() => {
              if (textInputRef.current) {
                textInputRef.current.focus();
              }
            }}
            style={{ marginLeft: 8, padding: 4 }}
          >
            <Ionicons
              name="options"
              size={size === 'sm' ? 16 : size === 'lg' ? 20 : 18}
              color={getColor('textMuted', isDark)}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Otherwise render as pressable
  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
      <View
        style={{
          backgroundColor: getColor('surface', isDark),
          borderWidth: 1,
          borderColor: getColor('border', isDark),
          borderRadius: 8,
          shadowColor: getColor('shadow', isDark),
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 2,
          elevation: 2,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 }}>
          <Ionicons
            name="search"
            size={size === 'sm' ? 16 : size === 'lg' ? 20 : 18}
            color={getColor('textMuted', isDark)}
            style={{ marginRight: 8 }}
          />
          <Text
            style={{
              fontSize: fontSize,
              color: getColor('textMuted', isDark),
              flex: 1,
            }}
          >
            {value || placeholder}
          </Text>
          <Ionicons
            name="options"
            size={size === 'sm' ? 16 : size === 'lg' ? 20 : 18}
            color={getColor('textMuted', isDark)}
            style={{ marginLeft: 8 }}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};
