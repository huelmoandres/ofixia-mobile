import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { FormField } from '@/components/common/FormField';
import { SelectField } from '@/components/common/SelectField';
import { PhoneField } from '@/components/common/PhoneField';
import { providerRegisterFormSchema, ProviderRegisterFormData } from '@/schemas/auth/providerRegisterSchema';
import { useCountries, useProvinces, useCities } from '@/hooks/location/useLocation';
import { DEFAULT_COUNTRY } from '@/constants/countries';

interface ProviderRegisterFormProps {
  onSubmit: (data: ProviderRegisterFormData) => Promise<boolean>;
  isLoading: boolean;
}

export const ProviderRegisterForm: React.FC<ProviderRegisterFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const { isDark } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProviderRegisterFormData, any, ProviderRegisterFormData>({
    resolver: zodResolver(providerRegisterFormSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      full_name: '',
      phone_country: DEFAULT_COUNTRY.id,
      phone: '',
      description: '',
      years_of_experience: '',
      country_id: '',
      province_id: '',
      city_id: '',
    },
  });

  // Watch values for dependent fields
  const countryId = watch('country_id');
  const provinceId = watch('province_id');

  // Location data
  const { data: countries } = useCountries();
  const { data: provinces } = useProvinces(countryId || '');
  const { data: cities } = useCities(provinceId || '');

  // Clear dependent fields when parent changes
  React.useEffect(() => {
    if (countryId) {
      setValue('province_id', '');
      setValue('city_id', '');
    }
  }, [countryId, setValue]);

  React.useEffect(() => {
    if (provinceId) {
      setValue('city_id', '');
    }
  }, [provinceId, setValue]);

  const handleFormSubmit = async (data: ProviderRegisterFormData) => {
    await onSubmit(data);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(prev => !prev);
  };

  return (
    <View style={{ gap: 16 }}>
      <FormField
        control={control}
        name="full_name"
        label="Nombre Completo"
        placeholder="Tu nombre completo"
        error={errors.full_name}
        autoCapitalize="words"
      />

      <FormField
        control={control}
        name="email"
        label="Email"
        placeholder="tu@email.com"
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <PhoneField
        control={control}
        name="phone"
        label="Teléfono"
        placeholder="12345678"
        error={errors.phone}
      />

      <FormField
        control={control}
        name="description"
        label="Descripción"
        placeholder="Describe tu experiencia y servicios"
        error={errors.description}
        multiline={true}
        numberOfLines={3}
      />

      <FormField
        control={control}
        name="years_of_experience"
        label="Años de Experiencia"
        placeholder="0"
        error={errors.years_of_experience}
        keyboardType="numeric"
      />

      <SelectField
        control={control}
        name="country_id"
        label="País"
        placeholder="Selecciona tu país"
        options={countries?.map(country => ({
          id: country.id,
          name: country.name,
        })) || []}
        error={errors.country_id}
      />

      <SelectField
        control={control}
        name="province_id"
        label="Provincia"
        placeholder="Selecciona tu provincia"
        options={provinces?.map(province => ({
          id: province.id,
          name: province.name,
        })) || []}
        error={errors.province_id}
        disabled={!countryId}
      />

      <SelectField
        control={control}
        name="city_id"
        label="Ciudad"
        placeholder="Selecciona tu ciudad"
        options={cities?.map(city => ({
          id: city.id,
          name: city.name,
        })) || []}
        error={errors.city_id}
        disabled={!provinceId}
      />

      <FormField
        control={control}
        name="password"
        label="Contraseña"
        placeholder="Tu contraseña"
        error={errors.password}
        secureTextEntry={true}
        showPasswordToggle={true}
        isPasswordVisible={showPassword}
        onTogglePasswordVisibility={togglePasswordVisibility}
      />

      <FormField
        control={control}
        name="confirmPassword"
        label="Confirmar Contraseña"
        placeholder="Confirma tu contraseña"
        error={errors.confirmPassword}
        secureTextEntry={true}
        showPasswordToggle={true}
        isPasswordVisible={showConfirmPassword}
        onTogglePasswordVisibility={toggleConfirmPasswordVisibility}
      />

      <TouchableOpacity
        onPress={handleSubmit(handleFormSubmit)}
        disabled={isLoading}
        style={{
          backgroundColor: getColor('primary', isDark),
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: 'center',
          marginTop: 8,
          opacity: isLoading ? 0.7 : 1,
        }}
      >
        {isLoading ? (
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: 'white',
          }}>
            Creando cuenta...
          </Text>
        ) : (
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: 'white',
          }}>
            Crear Cuenta de Proveedor
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};
