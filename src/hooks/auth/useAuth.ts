// Custom auth hook for Ofixia app
// This file can be imported using: import { useAuth } from '@/hooks/auth/useAuth';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/store/auth';
import { LoginCredentials, RegisterCredentials } from '@/types/auth';
import { authService } from '@/services/auth';
import { queryKeys } from '@/utils/queryKeys';
import { ApiError } from '@/services/api';
import { showApiError, showSuccess, showError, showInfo } from '@/utils/notifications';

/**
 * useAuth - Hook de autenticación centralizado
 * - Maneja login, registro y logout
 * - Sin lógica de React Query fuera de este hook
 */
export const useAuth = () => {
  const { user, token, isAuthenticated, isLoading, login, logout, setLoading, hasRole, isProvider } = useAuthStore();
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      login(data.user, data.token, data.refresh_token);
      queryClient.invalidateQueries({ queryKey: [queryKeys.users.profile] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.users.stats] });
      showSuccess('Inicio de sesión exitoso');
    },
    onError: (error: unknown) => {
      if (error instanceof ApiError) {
        showApiError(error, 'Error de inicio de sesión');
      } else {
        showError('Error al iniciar sesión');
      }
    },
    onSettled: () => {
      setLoading(false);
    },
  });

  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      login(data.user, data.token, data.refresh_token);
      queryClient.invalidateQueries({ queryKey: [queryKeys.users.profile] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.users.stats] });
      showSuccess('Registro exitoso');
    },
    onError: (error: unknown) => {
      if (error instanceof ApiError) {
        showApiError(error, 'Error de registro');
      } else {
        showError('Error al registrar usuario');
      }
    },
    onSettled: () => {
      setLoading(false);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      logout();
      queryClient.clear();
      showInfo('Sesión cerrada');
    },
    onError: () => {
      // Incluso si falla la llamada, forzamos logout local por seguridad
      logout();
      queryClient.clear();
      showInfo('Sesión cerrada');
    },
  });

  /**
   * Inicia sesión con credenciales
   */
  const handleLogin = async (credentials: LoginCredentials): Promise<boolean> => {
    try {
      setLoading(true);
      await loginMutation.mutateAsync(credentials);
      return true;
    } catch (_error) {
      return false;
    }
  };

  /**
   * Registra un nuevo usuario
   */
  const handleRegister = async (credentials: RegisterCredentials): Promise<boolean> => {
    try {
      setLoading(true);
      await registerMutation.mutateAsync(credentials);
      return true;
    } catch (_error) {
      return false;
    }
  };

  /**
   * Cierra la sesión del usuario actual
   */
  const handleLogout = async (): Promise<void> => {
    await logoutMutation.mutateAsync();
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading: isLoading || loginMutation.isPending || registerMutation.isPending,
    error: loginMutation.error || registerMutation.error,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    hasRole,
    isProvider,
    clearError: () => {
      loginMutation.reset();
      registerMutation.reset();
    },
  };
};
