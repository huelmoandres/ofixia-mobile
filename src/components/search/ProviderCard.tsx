import React from 'react';
import { Pressable, View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProviderWithUser } from '@/types/providers';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

interface ProviderCardProps {
  provider: ProviderWithUser;
  onPress: (providerId: string) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const ProviderCard: React.FC<ProviderCardProps> = ({ 
  provider, 
  onPress, 
  size = 'md' 
}) => {
  const { isDark } = useTheme();
  const [imageError, setImageError] = React.useState<boolean>(false);

  const handleImageError = (): void => {
    setImageError(true);
  };

  const formatRating = (rating: string | number): string => {
    const numRating = typeof rating === 'string' ? parseFloat(rating) : rating;
    return numRating.toFixed(1);
  };

  const getRatingColor = (rating: string | number): string => {
    const numRating = typeof rating === 'string' ? parseFloat(rating) : rating;
    if (numRating >= 4.5) return getColor('success', isDark);
    if (numRating >= 4.0) return getColor('warning', isDark);
    return getColor('textMuted', isDark);
  };

  const handlePress = () => {
    if (onPress) {
      onPress(provider.id);
    }
  };

  return (
    <Pressable onPress={handlePress}>
      <View
        style={{
          backgroundColor: getColor('surface', isDark),
          borderRadius: 12,
          shadowColor: getColor('shadow', isDark),
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
          overflow: 'hidden',
          marginBottom: 16,
          width: '100%',
        }}
      >
        {/* Header with Image and Verification Badge */}
        <View style={{ position: 'relative' }}>
          {provider.avatar_url && !imageError ? (
            <Image
              source={{ uri: provider.avatar_url }}
              style={{
                width: '100%',
                height: 120,
              }}
              resizeMode="cover"
              onError={handleImageError}
            />
          ) : (
            <View style={{
              width: '100%',
              height: 120,
              backgroundColor: getColor('borderLight', isDark),
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <Ionicons 
                name="person" 
                size={48} 
                color={getColor('textMuted', isDark)} 
              />
              <Text style={{
                fontSize: 12,
                color: getColor('textMuted', isDark),
                marginTop: 4,
                textAlign: 'center',
              }}>
                Sin imagen
              </Text>
            </View>
          )}
          {provider.is_verified && (
            <View
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                backgroundColor: getColor('success', isDark),
                borderRadius: 16,
                padding: 6,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Ionicons name="checkmark-circle" size={14} color="white" />
              <Text style={{ 
                fontSize: 10, 
                fontWeight: '600', 
                color: 'white' 
              }}>
                Verificado
              </Text>
            </View>
          )}
        </View>

        {/* Content */}
        <View style={{ padding: 20, gap: 16 }}>
          {/* Provider Name and Location */}
          <View style={{ gap: 4 }}>
            <Text 
              style={{ 
                fontSize: 18, 
                fontWeight: '700', 
                color: getColor('text', isDark),
              }}
              numberOfLines={1}
            >
              {provider.user.full_name}
            </Text>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="location" size={14} color={getColor('textMuted', isDark)} />
              <Text style={{ 
                fontSize: 14, 
                color: getColor('textSecondary', isDark),
                flex: 1,
              }}
              numberOfLines={1}
              >
                {provider.city.name}, {provider.province.name}
              </Text>
            </View>
          </View>

          {/* Description */}
          {provider.description && (
            <Text 
              style={{ 
                fontSize: 14, 
                color: getColor('textSecondary', isDark),
                lineHeight: 20,
              }}
              numberOfLines={2}
            >
              {provider.description}
            </Text>
          )}

          {/* Stats Row */}
          <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 12,
            borderTopWidth: 1,
            borderTopColor: getColor('borderLight', isDark),
          }}>
            {/* Rating */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons 
                name="star" 
                size={16} 
                color={getRatingColor(provider.rating_avg)} 
              />
              <Text style={{ 
                fontSize: 14, 
                fontWeight: '600',
                color: getColor('text', isDark),
              }}>
                {formatRating(provider.rating_avg)}
              </Text>
              <Text style={{ 
                fontSize: 12, 
                color: getColor('textMuted', isDark),
              }}>
                ({provider.rating_count})
              </Text>
            </View>

            {/* Experience */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="time" size={14} color={getColor('textMuted', isDark)} />
              <Text style={{ 
                fontSize: 12, 
                color: getColor('textSecondary', isDark),
              }}>
                {provider.years_of_experience} años
              </Text>
            </View>

            {/* Services Count */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="briefcase" size={14} color={getColor('textMuted', isDark)} />
              <Text style={{ 
                fontSize: 12, 
                color: getColor('textSecondary', isDark),
              }}>
                {provider.services_count} servicios
              </Text>
            </View>
          </View>

          {/* Additional Stats */}
          <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="grid" size={14} color={getColor('textMuted', isDark)} />
              <Text style={{ 
                fontSize: 12, 
                color: getColor('textSecondary', isDark),
              }}>
                {provider.categories_count} categorías
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="chatbubble" size={14} color={getColor('textMuted', isDark)} />
              <Text style={{ 
                fontSize: 12, 
                color: getColor('textSecondary', isDark),
              }}>
                {provider.reviews_count} reseñas
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
};
