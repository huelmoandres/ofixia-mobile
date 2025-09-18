import React, { useState } from 'react';
import { View } from 'react-native';
import { BottomTabBar } from '@/components/common/BottomTabBar';
import { AppContainer } from '@/components/common/AppContainer';
import { Sidebar } from '@/components/common/Sidebar';
import { HomeScreen } from '@/screens/home/HomeScreen';
import { SearchScreen } from '@/screens/search/SearchScreen';
import { FavoritesScreen } from '@/screens/favorites/FavoritesScreen';
import { ProfileScreen } from '@/screens/profile/ProfileScreen';
import ServiceRequestsScreen from '@/screens/requests/ServiceRequestsScreen';
import { ProviderDetailScreenSimple } from '@/screens/providers/ProviderDetailScreenSimple';
import { LoginScreen } from '@/screens/auth/LoginScreen';
import { RegisterScreen } from '@/screens/auth/RegisterScreen';
import { useNavigationStore } from '@/store/navigation';
import { useAuthStore } from '@/store/auth';
import { useUIStore } from '@/store/ui';
import { TAB_CONFIG } from '@/constants/navigation';

export const MainNavigator: React.FC = () => {
  const { activeTab, navigateToTab, selectedProviderId, setSelectedProviderId, isServiceRequestsOpen, setServiceRequestsOpen } = useNavigationStore();
  const { isAuthenticated } = useAuthStore();
  const { isSidebarVisible, closeSidebar } = useUIStore();
  const [authScreen, setAuthScreen] = useState<'login' | 'register'>('login');

  const handleProviderPress = (providerId: string): void => {
    setSelectedProviderId(providerId);
  };

  const handleBackFromProviderDetail = (): void => {
    setSelectedProviderId(null);
  };

  const handleSearchPress = (): void => {
    // TODO: Navigate to search screen
  };

  const handleCategoryPress = (categoryId: string): void => {
    // TODO: Navigate to category screen
  };

  const handleTabPress = (tabKey: string): void => {
    if (isServiceRequestsOpen) {
      setServiceRequestsOpen(false);
    }
    navigateToTab(tabKey);
  };

  const handleNavigateToRegister = (): void => {
    setAuthScreen('register');
  };

  const handleNavigateToLogin = (): void => {
    setAuthScreen('login');
  };

  const handleAuthSuccess = (): void => {
    // Stay on profile tab, ProfileScreen will render after auth
  };

  const renderScreen = (): React.ReactElement => {
    if (isServiceRequestsOpen) {
      return (
        <ServiceRequestsScreen
          onRequestPress={() => {}}
          onBack={() => setServiceRequestsOpen(false)}
        />
      );
    }
    // If user taps on Profile tab but is not authenticated, show auth screens
    if (!isAuthenticated && activeTab === 'profile') {
      if (authScreen === 'register') {
        return (
          <RegisterScreen
            onNavigateToLogin={handleNavigateToLogin}
            onRegisterSuccess={handleAuthSuccess}
          />
        );
      }
      return (
        <LoginScreen
          onNavigateToRegister={handleNavigateToRegister}
          onLoginSuccess={handleAuthSuccess}
        />
      );
    }

    if (selectedProviderId) {
      return (
        <ProviderDetailScreenSimple
          providerId={selectedProviderId}
          onBack={handleBackFromProviderDetail}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            onProviderPress={handleProviderPress}
            onSearchPress={handleSearchPress}
            onCategoryPress={handleCategoryPress}
          />
        );
      case 'search':
        return <SearchScreen />;
      case 'favorites':
        return <FavoritesScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return (
          <HomeScreen
            onProviderPress={handleProviderPress}
            onSearchPress={handleSearchPress}
            onCategoryPress={handleCategoryPress}
          />
        );
    }
  };

  return (
    <AppContainer marginTop={0}>
      <View style={{ flex: 1 }}>
        {renderScreen()}
        <BottomTabBar
          activeTab={activeTab}
          onTabPress={handleTabPress}
          tabs={TAB_CONFIG.map(tab =>
            tab.key === 'profile' && !isAuthenticated
              ? { ...tab, title: 'Ingresar', icon: 'log-in-outline', activeIcon: 'log-in' }
              : tab
          )}
          size="sm"
        />
        <Sidebar
          isVisible={isSidebarVisible}
          onClose={() => {
            if (isServiceRequestsOpen) {
              setServiceRequestsOpen(false);
            }
            closeSidebar();
          }}
        />
      </View>
    </AppContainer>
  );
};
