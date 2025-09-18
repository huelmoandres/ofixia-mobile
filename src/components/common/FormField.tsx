import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

interface FormFieldProps extends TextInputProps {
  label: string;
  required?: boolean;
  error?: string;
  helperText?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  required = false,
  error,
  helperText,
  style,
  ...textInputProps
}) => {
  const { isDark } = useTheme();

  return (
    <View style={{ marginBottom: 20 }}>
      {/* Label */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: getColor('text', isDark),
        }}>
          {label}
        </Text>
        {required && (
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: getColor('error', isDark),
            marginLeft: 4,
          }}>
            *
          </Text>
        )}
      </View>

      {/* Input */}
      <TextInput
        style={{
          borderWidth: 2,
          borderColor: error ? getColor('error', isDark) : getColor('border', isDark),
          borderRadius: 12,
          padding: 16,
          fontSize: 16,
          color: getColor('text', isDark),
          backgroundColor: getColor('background', isDark),
          ...style,
        }}
        placeholderTextColor={getColor('textMuted', isDark)}
        {...textInputProps}
      />

      {/* Helper Text or Error */}
      {(helperText || error) && (
        <Text style={{
          fontSize: 14,
          color: error ? getColor('error', isDark) : getColor('textSecondary', isDark),
          marginTop: 6,
          marginLeft: 4,
        }}>
          {error || helperText}
        </Text>
      )}
    </View>
  );
};
