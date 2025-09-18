import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { Button } from '@/components/common/Button';

interface ModalActionsProps {
  onCancel: () => void;
  onConfirm: () => void;
  cancelText?: string;
  confirmText?: string;
  isLoading?: boolean;
  isConfirmDisabled?: boolean;
  showCancel?: boolean;
}

export const ModalActions: React.FC<ModalActionsProps> = ({
  onCancel,
  onConfirm,
  cancelText = 'Cancelar',
  confirmText = 'Confirmar',
  isLoading = false,
  isConfirmDisabled = false,
  showCancel = true,
}) => {
  const { isDark } = useTheme();

  return (
    <View style={{
      flexDirection: 'row',
      gap: 12,
      marginTop: 24,
      paddingTop: 20,
      borderTopWidth: 1,
      borderTopColor: getColor('borderLight', isDark),
    }}>
      {showCancel && (
        <Button
          variant="outline"
          size="lg"
          onPress={onCancel}
          disabled={isLoading}
          style={{ flex: 1 }}
        >
          <Text style={{
            color: getColor('primary', isDark),
            fontWeight: '600',
            fontSize: 16,
          }}>
            {cancelText}
          </Text>
        </Button>
      )}
      
      <Button
        size="lg"
        onPress={onConfirm}
        disabled={isConfirmDisabled || isLoading}
        style={{ flex: 1 }}
      >
        {isLoading ? (
          <ActivityIndicator color="white" size="small" />
        ) : (
          <Text style={{
            color: 'white',
            fontWeight: '600',
            fontSize: 16,
          }}>
            {confirmText}
          </Text>
        )}
      </Button>
    </View>
  );
};
