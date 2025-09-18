import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContainer } from '@/components/common/AppContainer';
import { Logo } from '@/components/common/Logo';
import { useAuth } from '@/hooks/auth/useAuth';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { UserRegisterForm } from '@/components/auth/UserRegisterForm';
import { ProviderRegisterForm } from '@/components/auth/ProviderRegisterForm';
import { UserRegisterFormData } from '@/schemas/auth/userRegisterSchema';
import { ProviderRegisterFormData } from '@/schemas/auth/providerRegisterSchema';

interface RegisterScreenProps {
  onNavigateToLogin?: () => void;
  onRegisterSuccess?: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ 
  onNavigateToLogin,
  onRegisterSuccess 
}) => {
  const { isDark } = useTheme();
  const { register, isLoading } = useAuth();
  const [userType, setUserType] = useState<'user' | 'provider'>('user');

  const handleUserRegister = async (data: UserRegisterFormData): Promise<boolean> => {
    const success = await register({
      ...data,
      userType: 'user',
    });
    if (success && onRegisterSuccess) {
      onRegisterSuccess();
    }
    return success;
  };

  const handleProviderRegister = async (data: ProviderRegisterFormData): Promise<boolean> => {
    const success = await register({
      ...data,
      userType: 'provider',
    });
    if (success && onRegisterSuccess) {
      onRegisterSuccess();
    }
    return success;
  };

  return (
    <AppContainer marginTop={0}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          style={{ flex: 1 }} 
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{
            flex: 1,
            justifyContent: 'center',
            paddingHorizontal: 24,
            paddingVertical: 40,
          }}>
            <View style={{
              alignItems: 'center',
              marginBottom: 32,
            }}>
              <Logo size="lg" />
              
              <Text style={{
                fontSize: 28,
                fontWeight: 'bold',
                color: getColor('text', isDark),
                marginBottom: 8,
                marginTop: 16,
              }}>
                Crear Cuenta
              </Text>
              
              <Text style={{
                fontSize: 16,
                color: getColor('textSecondary', isDark),
                textAlign: 'center',
                lineHeight: 24,
              }}>
                Completa tus datos para crear tu cuenta
              </Text>
            </View>

            {/* User Type Selection */}
            <View style={{ marginBottom: 24 }}>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: getColor('text', isDark),
                marginBottom: 12,
              }}>
                Tipo de Cuenta
              </Text>
              <View style={{
                flexDirection: 'row',
                gap: 12,
              }}>
                <TouchableOpacity
                  onPress={() => setUserType('user')}
                  style={{
                    flex: 1,
                    backgroundColor: userType === 'user' 
                      ? getColor('primary', isDark) 
                      : getColor('surface', isDark),
                    borderWidth: 1,
                    borderColor: userType === 'user' 
                      ? getColor('primary', isDark) 
                      : getColor('border', isDark),
                    borderRadius: 12,
                    paddingVertical: 16,
                    paddingHorizontal: 12,
                    alignItems: 'center',
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="person"
                    size={24}
                    color={userType === 'user' 
                      ? 'white' 
                      : getColor('textSecondary', isDark)}
                  />
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: userType === 'user' 
                      ? 'white' 
                      : getColor('text', isDark),
                    marginTop: 4,
                  }}>
                    Usuario
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setUserType('provider')}
                  style={{
                    flex: 1,
                    backgroundColor: userType === 'provider' 
                      ? getColor('primary', isDark) 
                      : getColor('surface', isDark),
                    borderWidth: 1,
                    borderColor: userType === 'provider' 
                      ? getColor('primary', isDark) 
                      : getColor('border', isDark),
                    borderRadius: 12,
                    paddingVertical: 16,
                    paddingHorizontal: 12,
                    alignItems: 'center',
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="business"
                    size={24}
                    color={userType === 'provider' 
                      ? 'white' 
                      : getColor('textSecondary', isDark)}
                  />
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: userType === 'provider' 
                      ? 'white' 
                      : getColor('text', isDark),
                    marginTop: 4,
                  }}>
                    Proveedor
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Form Components */}
            {userType === 'user' ? (
              <UserRegisterForm
                onSubmit={handleUserRegister}
                isLoading={isLoading}
              />
            ) : (
              <ProviderRegisterForm
                onSubmit={handleProviderRegister}
                isLoading={isLoading}
              />
            )}

            {/* Login Link */}
            {onNavigateToLogin && (
              <View style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 24,
              }}>
                <Text style={{
                  fontSize: 14,
                  color: getColor('textSecondary', isDark),
                }}>
                  ¿Ya tienes cuenta?
                </Text>
                <TouchableOpacity
                  onPress={onNavigateToLogin}
                  style={{ marginLeft: 4 }}
                >
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: getColor('primary', isDark),
                  }}>
                    Inicia sesión
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AppContainer>
  );
};
