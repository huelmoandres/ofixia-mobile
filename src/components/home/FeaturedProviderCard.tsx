// Featured provider card component for Ofixia app
// This file can be imported using: import { FeaturedProviderCard } from '@/components/home/FeaturedProviderCard';

import React from 'react';
import { Pressable, View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FeaturedProvider } from '@/types/home';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

interface FeaturedProviderCardProps {
  provider: FeaturedProvider;
  onPress: (providerId: string) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const FeaturedProviderCard: React.FC<FeaturedProviderCardProps> = ({ 
  provider, 
  onPress, 
  size = 'sm' 
}) => {
  const cardWidth = size === 'sm' ? 160 : size === 'lg' ? 200 : 180;
  const imageHeight = size === 'sm' ? 100 : size === 'lg' ? 120 : 110;
  const { isDark } = useTheme();
  const [imageError, setImageError] = React.useState<boolean>(false);

  const handleImageError = (): void => {
    setImageError(true);
  };

  const handlePress = (): void => {
    onPress(provider.id);
  };

  return (
    <Pressable onPress={handlePress}>
      <View
        style={{
          width: cardWidth,
          backgroundColor: getColor('surface', isDark),
          borderRadius: 8,
          shadowColor: getColor('shadow', isDark),
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
          overflow: 'hidden',
        }}
      >
        {/* Provider Image */}
        <View style={{ position: 'relative' }}>
          {provider.avatar_url && !imageError ? (
            <Image
              source={{ uri: provider.avatar_url }}
              style={{
                width: '100%',
                height: imageHeight,
              }}
              resizeMode="cover"
              onError={handleImageError}
            />
          ) : (
            <View
              style={{
                width: '100%',
                height: imageHeight,
                backgroundColor: getColor('borderLight', isDark),
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Ionicons
                name="person"
                size={size === 'lg' ? 56 : size === 'md' ? 48 : 40}
                color={getColor('textMuted', isDark)}
              />
              <Text
                style={{
                  fontSize: 12,
                  color: getColor('textMuted', isDark),
                  marginTop: 4,
                  textAlign: 'center',
                }}
              >
                Sin imagen
              </Text>
            </View>
          )}
          {provider.is_verified && (
            <View
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                backgroundColor: getColor('success', isDark),
                borderRadius: 12,
                padding: 4,
              }}
            >
              <Ionicons name="checkmark-circle" size={12} color="white" />
            </View>
          )}
        </View>

        {/* Provider Info */}
        <View style={{ padding: 12, gap: 4 }}>
          <Text 
            style={{ 
              fontSize: 14, 
              fontWeight: '600', 
              color: getColor('text', isDark),
            }}
            numberOfLines={1}
          >
            {provider.description}
          </Text>
          
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="star" size={12} color={getColor('warning', isDark)} />
            <Text style={{ 
              fontSize: 12, 
              color: getColor('textSecondary', isDark) 
            }}>
              {provider.rating_display} ({provider.rating_count})
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="time" size={12} color={getColor('textMuted', isDark)} />
            <Text style={{ 
              fontSize: 12, 
              color: getColor('textSecondary', isDark) 
            }}>
              {provider.years_of_experience} años
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};
