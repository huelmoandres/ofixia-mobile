import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { Control, Controller, FieldError } from 'react-hook-form';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { SelectField } from '@/components/common/SelectField';
import { COUNTRIES } from '@/constants/countries';

interface PhoneFieldProps {
  control: Control<any>;
  name: string;
  label: string;
  placeholder: string;
  error?: FieldError;
}

export const PhoneField: React.FC<PhoneFieldProps> = ({
  control,
  name,
  label,
  placeholder,
  error,
}) => {
  const { isDark } = useTheme();

  return (
    <View>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: getColor('text', isDark),
        marginBottom: 8,
      }}>
        {label}
      </Text>
      
      <View style={{
        flexDirection: 'row',
        gap: 8,
        alignItems: 'flex-end',
      }}>
        {/* Country Code Selector */}
        <View style={{ flex: 0.35 }}>
          <SelectField
            control={control}
            name={`${name}_country`}
            label=""
            placeholder="País"
            options={COUNTRIES.map(country => ({
              id: country.id,
              name: `${country.flag} ${country.code}`,
            }))}
            error={error}
          />
        </View>

        {/* Phone Number Input */}
        <View style={{ flex: 0.65 }}>
          <Controller
            control={control}
            name={name}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                value={value}
                onChangeText={(text) => {
                  // Only allow numbers
                  const numericValue = text.replace(/[^0-9]/g, '');
                  onChange(numericValue);
                }}
                onBlur={onBlur}
                placeholder={placeholder}
                placeholderTextColor={getColor('textMuted', isDark)}
                keyboardType="numeric"
                style={{
                  backgroundColor: getColor('surface', isDark),
                  borderWidth: 1,
                  borderColor: error ? getColor('error', isDark) : getColor('border', isDark),
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 16,
                  fontSize: 16,
                  color: getColor('text', isDark),
                  height: 56,
                }}
              />
            )}
          />
        </View>
      </View>
      
      {error && (
        <Text style={{
          fontSize: 14,
          color: getColor('error', isDark),
          marginTop: 4,
        }}>
          {error.message}
        </Text>
      )}
    </View>
  );
};
