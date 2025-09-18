// Profile screen for Ofixia app
// This file can be imported using: import { ProfileScreen } from '@/screens/profile/ProfileScreen';

import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { AppContainer } from '@/components/common/AppContainer';
import { Header } from '@/components/common/Header';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useUserProfile } from '@/hooks/users/useUser';
import { useAuthStore } from '@/store/auth';
import { useProviderServices } from '@/hooks/providers/useProviderServices';
import { ProviderServicesResponse } from '@/types/services';
import { Logo } from '@/components/common/Logo';
import { AuthNavigator } from '@/components/navigation/AuthNavigator';
import { Button } from '@/components/common/Button';
import { UserInfoCard } from '@/components/profile/UserInfoCard';
import { ProviderInfoCard } from '@/components/profile/ProviderInfoCard';
import { ProviderStatsCard } from '@/components/profile/ProviderStatsCard';
import { ProviderServicesCard } from '@/components/profile/ProviderServicesCard';
import { ProviderSetupCard } from '@/components/profile/ProviderSetupCard';
import { ProviderServicesManager } from '@/components/profile/ProviderServicesManager';

export const ProfileScreen: React.FC = () => {
  const { isDark } = useTheme();
  const { isAuthenticated, user } = useAuthStore();
  const { data: profile, isLoading } = useUserProfile();
  const { data: providerServices } = useProviderServices(profile?.provider?.id || '');
  const [showAuth, setShowAuth] = useState(false);
  const [isManagingServices, setIsManagingServices] = useState(false);

  const handleLoginPress = useCallback(() => {
    setShowAuth(true);
  }, []);

  const handleEditUser = useCallback(() => {
    // TODO: Implement user edit functionality
    console.log('Edit user profile');
  }, []);

  const handleEditProvider = useCallback(() => {
    // TODO: Implement provider edit functionality
    console.log('Edit provider profile');
  }, []);

  const handleEditServices = useCallback(() => {
    setIsManagingServices(true);
  }, []);

  const handleSetupComplete = useCallback(() => {
    // Refresh data after setup is complete
    // The mutations will invalidate the queries automatically
  }, []);

  const handleCloseServicesManager = useCallback(() => {
    setIsManagingServices(false);
  }, []);

  return (
    <AppContainer marginTop={0}>
      <Header size="md" />
      <ScrollView style={{ flex: 1 }}>
        <View style={{ padding: 16 }}>
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: getColor('text', isDark),
            marginBottom: 16,
          }}>
            Perfil
          </Text>

          <Text style={{
            fontSize: 16,
            color: getColor('textSecondary', isDark),
            lineHeight: 24,
            marginBottom: 24,
          }}>
            Gestiona tu perfil, configuración y preferencias. Aquí puedes ver y editar tu información personal, configurar notificaciones y más.
          </Text>

          {/* Gate: unauthenticated -> show login prompt */}
          {!isAuthenticated ? (
            <View style={{
              backgroundColor: getColor('surface', isDark),
              borderRadius: 12,
              padding: 24,
              borderWidth: 1,
              borderColor: getColor('border', isDark),
              marginBottom: 16,
              alignItems: 'center',
              gap: 16,
            }}>
              {showAuth ? (
                <AuthNavigator onAuthSuccess={() => setShowAuth(false)} />
              ) : (
                <>
                  <Logo size="lg" />
                  <Text style={{
                    fontSize: 16,
                    color: getColor('textSecondary', isDark),
                    textAlign: 'center',
                    lineHeight: 22,
                  }}>
                    Inicia sesión para ver y editar tu perfil
                  </Text>
                  <Button size="md" onPress={handleLoginPress}>
                    Iniciar sesión
                  </Button>
                </>
              )}
            </View>
          ) : (
            <>
              {/* Loading State */}
              {isLoading ? (
                <View style={{
                  backgroundColor: getColor('surface', isDark),
                  borderRadius: 12,
                  padding: 24,
                  borderWidth: 1,
                  borderColor: getColor('border', isDark),
                  marginBottom: 16,
                  alignItems: 'center',
                }}>
                  <ActivityIndicator color={getColor('primary', isDark)} size="large" />
                  <Text style={{
                    fontSize: 16,
                    color: getColor('textSecondary', isDark),
                    marginTop: 16,
                  }}>
                    Cargando perfil...
                  </Text>
                </View>
              ) : (
                <>
                  {/* User Info Card */}
                  {profile && (
                    <UserInfoCard 
                      user={profile} 
                      onEdit={handleEditUser}
                    />
                  )}

                  {/* Provider Info Card */}
                  {profile?.provider && (
                    <ProviderInfoCard 
                      provider={profile.provider} 
                      onEdit={handleEditProvider}
                    />
                  )}

                  {/* Provider Setup Card - Show when no services */}
                  {profile?.provider && (!providerServices || (providerServices as ProviderServicesResponse).services_by_category.length === 0) && (
                    <ProviderSetupCard 
                      providerId={profile.provider.id}
                      onSetupComplete={handleSetupComplete}
                    />
                  )}

                  {/* Provider Services Manager - Edit/add services */}
                  {profile?.provider && isManagingServices && (
                    <ProviderServicesManager
                      providerId={profile.provider.id}
                      initiallySelectedServiceIds={
                        ((providerServices as ProviderServicesResponse)?.services_by_category || [])
                          .flatMap(category => category.services.map(service => service.id))
                      }
                      onClose={handleCloseServicesManager}
                    />
                  )}

                  {/* Provider Services Card - Show when has services and not managing */}
                  {profile?.provider && !isManagingServices && providerServices && (providerServices as ProviderServicesResponse).services_by_category.length > 0 && (
                    <ProviderServicesCard 
                      servicesByCategory={(providerServices as ProviderServicesResponse).services_by_category}
                      onEdit={handleEditServices}
                    />
                  )}

                  {/* Account Type Badge */}
                  {profile?.provider && (
                    <View style={{
                      backgroundColor: getColor('primary', isDark),
                      borderRadius: 12,
                      padding: 16,
                      borderWidth: 1,
                      borderColor: getColor('primary', isDark),
                      marginBottom: 16,
                      alignItems: 'center',
                    }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Ionicons 
                          name="business" 
                          size={20} 
                          color="white" 
                        />
                        <Text style={{
                          fontSize: 16,
                          fontWeight: '600',
                          color: 'white',
                        }}>
                          Cuenta de Proveedor
                        </Text>
                      </View>
                      <Text style={{
                        fontSize: 14,
                        color: 'white',
                        opacity: 0.9,
                        marginTop: 4,
                        textAlign: 'center',
                      }}>
                        Tienes acceso a funcionalidades especiales para proveedores
                      </Text>
                    </View>
                  )}

                  {/* Quick Actions */}
                  <View style={{
                    backgroundColor: getColor('surface', isDark),
                    borderRadius: 12,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: getColor('border', isDark),
                    marginBottom: 16,
                  }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: '600',
                      color: getColor('text', isDark),
                      marginBottom: 12,
                    }}>
                      Acciones Rápidas
                    </Text>
                    
                    <View style={{ gap: 8 }}>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onPress={handleEditUser}
                        style={{ justifyContent: 'flex-start' }}
                      >
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                          <Ionicons name="pencil" size={16} color={getColor('primary', isDark)} />
                          <Text style={{ color: getColor('text', isDark) }}>Editar perfil</Text>
                        </View>
                      </Button>
                      
                      {profile?.provider && (
                        <>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onPress={handleEditProvider}
                            style={{ justifyContent: 'flex-start' }}
                          >
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                              <Ionicons name="business" size={16} color={getColor('primary', isDark)} />
                              <Text style={{ color: getColor('text', isDark) }}>Editar información de proveedor</Text>
                            </View>
                          </Button>
                          
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onPress={handleEditServices}
                            style={{ justifyContent: 'flex-start' }}
                          >
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                              <Ionicons name="construct" size={16} color={getColor('primary', isDark)} />
                              <Text style={{ color: getColor('text', isDark) }}>Gestionar servicios</Text>
                            </View>
                          </Button>
                        </>
                      )}
                    </View>
                  </View>
                </>
              )}
            </>
          )}

          {/* Theme Toggle Section */}
          <View style={{
            backgroundColor: getColor('surface', isDark),
            borderRadius: 12,
            padding: 16,
            borderWidth: 1,
            borderColor: getColor('border', isDark),
            marginBottom: 16,
          }}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Ionicons
                  name={isDark ? 'moon' : 'sunny'}
                  size={20}
                  color={getColor('textSecondary', isDark)}
                />
                <Text style={{
                  fontSize: 16,
                  fontWeight: '500',
                  color: getColor('text', isDark)
                }}>
                  Modo {isDark ? 'Oscuro' : 'Claro'}
                </Text>
              </View>
              <ThemeToggle size="sm" />
            </View>
          </View>
        </View>
      </ScrollView>
    </AppContainer>
  );
};
