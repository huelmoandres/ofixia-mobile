import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContainer } from '@/components/common/AppContainer';
import { Logo } from '@/components/common/Logo';
import { useAuth } from '@/hooks/auth/useAuth';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { LoginCredentials } from '@/types/auth';

interface LoginScreenProps {
  onNavigateToRegister?: () => void;
  onLoginSuccess?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ 
  onNavigateToRegister,
  onLoginSuccess 
}) => {
  const { isDark } = useTheme();
  const { login, isLoading } = useAuth();
  
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errors, setErrors] = useState<Partial<LoginCredentials>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<LoginCredentials> = {};

    if (!credentials.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
      newErrors.email = 'El email no es válido';
    }

    if (!credentials.password.trim()) {
      newErrors.password = 'La contraseña es requerida';
    } else if (credentials.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEmailChange = useCallback((text: string): void => {
    setCredentials(prev => ({ ...prev, email: text }));
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: undefined }));
    }
  }, [errors.email]);

  const handlePasswordChange = useCallback((text: string): void => {
    setCredentials(prev => ({ ...prev, password: text }));
    if (errors.password) {
      setErrors(prev => ({ ...prev, password: undefined }));
    }
  }, [errors.password]);

  const handleSubmit = useCallback(async (): Promise<void> => {
    if (!validateForm()) return;

    const success = await login(credentials);
    if (success && onLoginSuccess) {
      onLoginSuccess();
    }
  }, [credentials, login, onLoginSuccess]);

  const togglePasswordVisibility = useCallback((): void => {
    setShowPassword(prev => !prev);
  }, []);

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
              marginBottom: 48,
            }}>
              <Logo size="lg" />
              
              <Text style={{
                fontSize: 28,
                fontWeight: 'bold',
                color: getColor('text', isDark),
                marginBottom: 8,
                marginTop: 16,
              }}>
                Iniciar Sesión
              </Text>
              
              <Text style={{
                fontSize: 16,
                color: getColor('textSecondary', isDark),
                textAlign: 'center',
                lineHeight: 24,
              }}>
                Ingresa tus credenciales para acceder a tu cuenta
              </Text>
            </View>

            <View style={{ gap: 20 }}>
              <View>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: getColor('text', isDark),
                  marginBottom: 8,
                }}>
                  Email
                </Text>
                <View style={{
                  backgroundColor: getColor('surface', isDark),
                  borderWidth: 1,
                  borderColor: errors.email ? getColor('error', isDark) : getColor('border', isDark),
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 16,
                }}>
                  <TextInput
                    value={credentials.email}
                    onChangeText={handleEmailChange}
                    placeholder="tu@email.com"
                    placeholderTextColor={getColor('textMuted', isDark)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    style={{
                      fontSize: 16,
                      color: getColor('text', isDark),
                    }}
                  />
                </View>
                {errors.email && (
                  <Text style={{
                    fontSize: 14,
                    color: getColor('error', isDark),
                    marginTop: 4,
                  }}>
                    {errors.email}
                  </Text>
                )}
              </View>

              <View>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: getColor('text', isDark),
                  marginBottom: 8,
                }}>
                  Contraseña
                </Text>
                <View style={{
                  backgroundColor: getColor('surface', isDark),
                  borderWidth: 1,
                  borderColor: errors.password ? getColor('error', isDark) : getColor('border', isDark),
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                  <TextInput
                    value={credentials.password}
                    onChangeText={handlePasswordChange}
                    placeholder="Tu contraseña"
                    placeholderTextColor={getColor('textMuted', isDark)}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                    style={{
                      flex: 1,
                      fontSize: 16,
                      color: getColor('text', isDark),
                    }}
                  />
                  <TouchableOpacity
                    onPress={togglePasswordVisibility}
                    style={{ padding: 4 }}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-off' : 'eye'}
                      size={20}
                      color={getColor('textSecondary', isDark)}
                    />
                  </TouchableOpacity>
                </View>
                {errors.password && (
                  <Text style={{
                    fontSize: 14,
                    color: getColor('error', isDark),
                    marginTop: 4,
                  }}>
                    {errors.password}
                  </Text>
                )}
              </View>

              <TouchableOpacity
                onPress={handleSubmit}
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
                    Iniciando sesión...
                  </Text>
                ) : (
                  <Text style={{
                    fontSize: 16,
                    fontWeight: '600',
                    color: 'white',
                  }}>
                    Iniciar Sesión
                  </Text>
                )}
              </TouchableOpacity>

              {onNavigateToRegister && (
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
                    ¿No tienes cuenta?
                  </Text>
                  <TouchableOpacity
                    onPress={onNavigateToRegister}
                    style={{ marginLeft: 4 }}
                  >
                    <Text style={{
                      fontSize: 14,
                      fontWeight: '600',
                      color: getColor('primary', isDark),
                    }}>
                      Regístrate
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AppContainer>
  );
};
