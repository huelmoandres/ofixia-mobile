import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { Button } from '@/components/common/Button';
import { SimpleModal } from '@/components/common/SimpleModal';

interface ConfirmModalProps {
  isVisible: boolean;
  title: string;
  message?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmVariant?: 'primary' | 'outline' | 'ghost';
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isVisible,
  title,
  message,
  icon = 'alert',
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  confirmVariant = 'primary',
  onConfirm,
  onClose,
  isLoading = false,
}) => {
  const { isDark } = useTheme();

  return (
    <SimpleModal isVisible={isVisible} onClose={onClose} title={title} icon={icon}>
      <View style={{ gap: 16 }}>
        {message && (
          <Text style={{ color: getColor('textSecondary', isDark), lineHeight: 20 }}>{message}</Text>
        )}
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12 }}>
          <Button variant="ghost" size="sm" onPress={onClose} disabled={isLoading}>
            {cancelLabel}
          </Button>
          <Button variant={confirmVariant} size="sm" onPress={onConfirm} disabled={isLoading}>
            {confirmLabel}
          </Button>
        </View>
      </View>
    </SimpleModal>
  );
};

export default ConfirmModal;


