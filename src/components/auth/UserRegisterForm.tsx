import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { FormField } from '@/components/common/FormField';
import { PhoneField } from '@/components/common/PhoneField';
import { userRegisterSchema, UserRegisterFormData } from '@/schemas/auth/userRegisterSchema';
import { DEFAULT_COUNTRY } from '@/constants/countries';

interface UserRegisterFormProps {
  onSubmit: (data: UserRegisterFormData) => Promise<boolean>;
  isLoading: boolean;
}

export const UserRegisterForm: React.FC<UserRegisterFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const { isDark } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UserRegisterFormData>({
    resolver: zodResolver(userRegisterSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      full_name: '',
      phone_country: DEFAULT_COUNTRY.id,
      phone: '',
    },
  });

  const handleFormSubmit = async (data: UserRegisterFormData) => {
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
            Crear Cuenta de Usuario
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};
