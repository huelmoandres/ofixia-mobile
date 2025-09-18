import React, { useState } from 'react';
import { LoginScreen } from '@/screens/auth/LoginScreen';
import { RegisterScreen } from '@/screens/auth/RegisterScreen';

interface AuthNavigatorProps {
  onAuthSuccess?: () => void;
}

export const AuthNavigator: React.FC<AuthNavigatorProps> = ({ 
  onAuthSuccess 
}) => {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'register'>('login');

  const handleNavigateToRegister = (): void => {
    setCurrentScreen('register');
  };

  const handleNavigateToLogin = (): void => {
    setCurrentScreen('login');
  };

  const handleAuthSuccess = (): void => {
    if (onAuthSuccess) {
      onAuthSuccess();
    }
  };

  if (currentScreen === 'register') {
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
};
