import React, { useEffect, useRef } from 'react';
import { View, Text, Modal as RNModal, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { Button } from '@/components/common/Button';

interface ModalProps {
  isVisible: boolean;
  onClose: () => void;
  title: string;
  icon?: keyof typeof Ionicons.glyphMap;
  children: React.ReactNode;
  showCloseButton?: boolean;
  closeButtonDisabled?: boolean;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const Modal: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  title,
  icon,
  children,
  showCloseButton = true,
  closeButtonDisabled = false,
}) => {
  const { isDark } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(screenHeight)).current;

  useEffect(() => {
    if (isVisible) {
      // Reset values
      fadeAnim.setValue(0);
      slideAnim.setValue(screenHeight);
      
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: screenHeight,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isVisible, fadeAnim, slideAnim]);

  return (
    <RNModal
      visible={isVisible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      {/* Backdrop */}
      <Animated.View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          opacity: fadeAnim,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {/* Modal Container */}
        <Animated.View
          style={{
            transform: [{ translateY: slideAnim }],
            backgroundColor: getColor('surface', isDark),
            borderRadius: 16,
            margin: 20,
            maxWidth: screenWidth - 40,
            width: '100%',
            maxHeight: screenHeight * 0.8,
            minHeight: 400,
            shadowColor: getColor('shadow', isDark),
            shadowOffset: {
              width: 0,
              height: 8,
            },
            shadowOpacity: 0.3,
            shadowRadius: 16,
            elevation: 8,
          }}
        >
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
        </Animated.View>
      </Animated.View>
    </RNModal>
  );
};
