// Sidebar component for Ofixia app
// This file can be imported using: import { Sidebar } from '@/components/common/Sidebar';

import React from 'react';
import { View, Text, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { Logo } from '@/components/common/Logo';
import { useAuthStore } from '@/store/auth';
import { useNavigationStore } from '@/store/navigation';
import { NAVIGATION_TABS } from '@/constants/navigation';

interface SidebarProps {
  isVisible: boolean;
  onClose: () => void;
}

const { width: screenWidth } = Dimensions.get('window');
const SIDEBAR_WIDTH = screenWidth * 0.8;

export const Sidebar: React.FC<SidebarProps> = ({
  isVisible,
  onClose,
}) => {
  const { isDark, toggleTheme } = useTheme();
  const { isAuthenticated, logout } = useAuthStore();
  const { navigateToTab, setServiceRequestsOpen } = useNavigationStore();
  const slideAnim = React.useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const overlayAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (isVisible) {
      // Slide in
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(overlayAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: false,
        }),
      ]).start();
    } else {
      // Slide out
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -SIDEBAR_WIDTH,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(overlayAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
      ]).start();
    }
  }, [isVisible, slideAnim, overlayAnim]);

  const handleOverlayPress = (): void => {
    onClose();
  };

  const handleThemeToggle = (): void => {
    toggleTheme();
    // No cerramos el sidebar para que el usuario vea el cambio
  };

  const handleLogout = (): void => {
    logout();
    onClose();
  };

  const handleGoToProfile = (): void => {
    navigateToTab(NAVIGATION_TABS.PROFILE);
    onClose();
  };

  const handleGoToServiceRequests = (): void => {
    setServiceRequestsOpen(true);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000 }}>
      {/* Overlay */}
      <Animated.View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          opacity: overlayAnim,
        }}
      >
        <TouchableOpacity
          style={{ flex: 1 }}
          onPress={handleOverlayPress}
          activeOpacity={1}
        />
      </Animated.View>

      {/* Sidebar */}
      <Animated.View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: SIDEBAR_WIDTH,
          height: '100%',
          backgroundColor: getColor('surface', isDark),
          transform: [{ translateX: slideAnim }],
          shadowColor: getColor('shadow', isDark),
          shadowOffset: { width: 2, height: 0 },
          shadowOpacity: 0.25,
          shadowRadius: 8,
          elevation: 8,
        }}
      >
        {/* Header */}
        <View
          style={{
            paddingTop: 60,
            paddingHorizontal: 20,
            paddingBottom: 20,
            borderBottomWidth: 1,
            borderBottomColor: getColor('border', isDark),
          }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Logo size="md" />
            <TouchableOpacity
              onPress={onClose}
              style={{
                padding: 8,
                borderRadius: 8,
              }}
              activeOpacity={0.7}
            >
              <Ionicons
                name="close"
                size={24}
                color={getColor('textSecondary', isDark)}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu Items */}
        <View style={{ paddingTop: 20 }}>
          {/* Profile Item (compact) - only when authenticated */}
          {isAuthenticated && (
            <TouchableOpacity
              onPress={handleGoToProfile}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderBottomWidth: 1,
                borderBottomColor: getColor('border', isDark),
              }}
              activeOpacity={0.7}
            >
              <View style={{ 
                width: 32, 
                height: 32, 
                borderRadius: 16,
                backgroundColor: getColor('borderLight', isDark),
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12,
              }}>
                <Ionicons
                  name="person"
                  size={18}
                  color={getColor('textSecondary', isDark)}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '500',
                  color: getColor('text', isDark),
                }}>
                  Mi Perfil
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: getColor('textSecondary', isDark),
                  marginTop: 2,
                }}>
                  Ver y editar tu información
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={getColor('textMuted', isDark)}
              />
            </TouchableOpacity>
          )}

          {/* Service Requests - only when authenticated */}
          {isAuthenticated && (
            <TouchableOpacity
              onPress={handleGoToServiceRequests}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderBottomWidth: 1,
                borderBottomColor: getColor('border', isDark),
              }}
              activeOpacity={0.7}
            >
              <View style={{ 
                width: 32, 
                height: 32, 
                borderRadius: 16,
                backgroundColor: getColor('borderLight', isDark),
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12,
              }}>
                <Ionicons
                  name="construct"
                  size={18}
                  color={getColor('textSecondary', isDark)}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '500',
                  color: getColor('text', isDark),
                }}>
                  Solicitudes
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: getColor('textSecondary', isDark),
                  marginTop: 2,
                }}>
                  Ver y gestionar solicitudes
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={getColor('textMuted', isDark)}
              />
            </TouchableOpacity>
          )}

          {/* Theme Toggle Item (compact) */}
          <TouchableOpacity
            onPress={handleThemeToggle}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 16,
              paddingVertical: 12,
              borderBottomWidth: 1,
              borderBottomColor: getColor('border', isDark),
            }}
            activeOpacity={0.7}
          >
            <View style={{ 
              width: 32, 
              height: 32, 
              borderRadius: 16,
              backgroundColor: getColor('borderLight', isDark),
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 12,
            }}>
              <Ionicons
                name={isDark ? 'sunny' : 'moon'}
                size={18}
                color={getColor('textSecondary', isDark)}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '500',
                color: getColor('text', isDark),
              }}>
                Cambiar Tema
              </Text>
              <Text style={{
                fontSize: 12,
                color: getColor('textSecondary', isDark),
                marginTop: 2,
              }}>
                Modo {isDark ? 'Oscuro' : 'Claro'}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={getColor('textMuted', isDark)}
            />
          </TouchableOpacity>

          {/* Logout Item - only when authenticated */}
          {isAuthenticated && (
            <TouchableOpacity
              onPress={handleLogout}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderBottomWidth: 1,
                borderBottomColor: getColor('border', isDark),
              }}
              activeOpacity={0.7}
            >
              <View style={{ 
                width: 32, 
                height: 32, 
                borderRadius: 16,
                backgroundColor: getColor('borderLight', isDark),
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12,
              }}>
                <Ionicons
                  name="log-out"
                  size={18}
                  color={getColor('error', isDark)}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '500',
                  color: getColor('text', isDark),
                }}>
                  Cerrar sesión
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: getColor('textSecondary', isDark),
                  marginTop: 2,
                }}>
                  Salir de tu cuenta
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={getColor('textMuted', isDark)}
              />
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>
    </View>
  );
};
