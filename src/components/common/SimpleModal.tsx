import React from 'react';
import { View, Text, Modal as RNModal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { Button } from '@/components/common/Button';

interface SimpleModalProps {
  isVisible: boolean;
  onClose: () => void;
  title: string;
  icon?: keyof typeof Ionicons.glyphMap;
  children: React.ReactNode;
  showCloseButton?: boolean;
  closeButtonDisabled?: boolean;
}

export const SimpleModal: React.FC<SimpleModalProps> = ({
  isVisible,
  onClose,
  title,
  icon,
  children,
  showCloseButton = true,
  closeButtonDisabled = false,
}) => {
  const { isDark } = useTheme();

  return (
    <RNModal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Backdrop */}
      <View style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        {/* Modal Container */}
        <View style={{
          backgroundColor: getColor('surface', isDark),
          borderRadius: 16,
          margin: 20,
          maxWidth: 400,
          width: '100%',
          maxHeight: '80%',
          minHeight: 400,
          shadowColor: getColor('shadow', isDark),
          shadowOffset: {
            width: 0,
            height: 8,
          },
          shadowOpacity: 0.3,
          shadowRadius: 16,
          elevation: 8,
        }}>
          {/* Header */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 20,
            paddingBottom: 16,
            borderBottomWidth: 1,
            borderBottomColor: getColor('borderLight', isDark),
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
              {icon && (
                <View style={{
                  backgroundColor: getColor('primary', isDark),
                  borderRadius: 12,
                  width: 32,
                  height: 32,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Ionicons name={icon} size={18} color="white" />
                </View>
              )}
              <Text style={{
                fontSize: 20,
                fontWeight: '700',
                color: getColor('text', isDark),
                flex: 1,
              }}>
                {title}
              </Text>
            </View>
            {showCloseButton && (
              <Button
                variant="ghost"
                size="sm"
                onPress={onClose}
                disabled={closeButtonDisabled}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: getColor('borderLight', isDark),
                }}
              >
                <Ionicons 
                  name="close" 
                  size={18} 
                  color={getColor('textSecondary', isDark)} 
                />
              </Button>
            )}
          </View>

          {/* Content */}
          <View style={{ flex: 1, padding: 20 }}>
            {children}
          </View>
        </View>
      </View>
    </RNModal>
  );
};
