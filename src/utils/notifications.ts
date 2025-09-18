// Notifications utility for Ofixia app
// This file can be imported using: import { showNotification } from '@/utils/notifications';

import Toast from 'react-native-toast-message';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface NotificationOptions {
  title?: string;
  message: string;
  type?: NotificationType;
  duration?: number;
}

/**
 * Muestra una notificación toast
 * @param options - Opciones de la notificación
 */
export const showNotification = (options: NotificationOptions): void => {
  const { title, message, type = 'info', duration = 3000 } = options;

  Toast.show({
    type,
    text1: title,
    text2: message,
    visibilityTime: duration,
    autoHide: true,
    topOffset: 50,
  });
};

/**
 * Muestra una notificación de éxito
 * @param message - Mensaje a mostrar
 * @param title - Título opcional
 */
export const showSuccess = (message: string, title?: string): void => {
  showNotification({
    type: 'success',
    title: title || 'Éxito',
    message,
  });
};

/**
 * Muestra una notificación de error
 * @param message - Mensaje de error
 * @param title - Título opcional
 */
export const showError = (message: string, title?: string): void => {
  showNotification({
    type: 'error',
    title: title || 'Error',
    message,
  });
};

/**
 * Muestra una notificación de información
 * @param message - Mensaje informativo
 * @param title - Título opcional
 */
export const showInfo = (message: string, title?: string): void => {
  showNotification({
    type: 'info',
    title: title || 'Información',
    message,
  });
};

/**
 * Muestra una notificación de advertencia
 * @param message - Mensaje de advertencia
 * @param title - Título opcional
 */
export const showWarning = (message: string, title?: string): void => {
  showNotification({
    type: 'warning',
    title: title || 'Advertencia',
    message,
  });
};

/**
 * Muestra una notificación de error de API
 * @param error - Error de la API
 * @param title - Título opcional
 */
export const showApiError = (error: any, title?: string): void => {
  let message = 'Ha ocurrido un error inesperado';
  
  if (error?.message) {
    message = error.message;
  } else if (typeof error === 'string') {
    message = error;
  }

  showError(message, title || 'Error de API');
};
