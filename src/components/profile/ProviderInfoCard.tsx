import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { Provider } from '@/types/providers';

interface ProviderInfoCardProps {
  provider: Provider;
  onEdit?: () => void;
}

export const ProviderInfoCard: React.FC<ProviderInfoCardProps> = ({
  provider,
  onEdit,
}) => {
  const { isDark } = useTheme();

  const formatRating = (rating: string) => {
    const numRating = parseFloat(rating);
    return isNaN(numRating) ? '0.0' : numRating.toFixed(1);
  };

  return (
    <View style={{
      backgroundColor: getColor('surface', isDark),
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: getColor('border', isDark),
      marginBottom: 16,
    }}>
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons 
            name="business" 
            size={24} 
            color={getColor('primary', isDark)} 
          />
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: getColor('text', isDark),
          }}>
            Información de Proveedor
          </Text>
        </View>
        {onEdit && (
          <TouchableOpacity
            onPress={onEdit}
            style={{
              padding: 8,
              borderRadius: 8,
              backgroundColor: getColor('primary', isDark),
            }}
          >
            <Ionicons name="pencil" size={16} color="white" />
          </TouchableOpacity>
        )}
      </View>

      {/* Provider Info */}
      <View style={{ gap: 12 }}>
        {/* Description */}
        <View style={{ gap: 4 }}>
          <Text style={{
            fontSize: 14,
            fontWeight: '500',
            color: getColor('textSecondary', isDark),
          }}>
            Descripción
          </Text>
          <Text style={{
            fontSize: 14,
            color: getColor('text', isDark),
            lineHeight: 20,
          }}>
            {provider.description || 'Sin descripción'}
          </Text>
        </View>

        {/* Experience */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons 
            name="time" 
            size={20} 
            color={getColor('textSecondary', isDark)} 
          />
          <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark) }}>
            {provider.years_of_experience} años de experiencia
          </Text>
        </View>

        {/* Rating */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons 
            name="star" 
            size={20} 
            color={getColor('warning', isDark)} 
          />
          <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark) }}>
            {formatRating(provider.rating_avg)} ({provider.rating_count} reseñas)
          </Text>
        </View>

        {/* Verification Status */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons 
            name={provider.is_verified ? "checkmark-circle" : "close-circle"} 
            size={20} 
            color={provider.is_verified ? getColor('success', isDark) : getColor('error', isDark)} 
          />
          <Text style={{ 
            fontSize: 14, 
            color: getColor('textSecondary', isDark),
            fontWeight: provider.is_verified ? '500' : '400',
          }}>
            {provider.is_verified ? 'Verificado' : 'No verificado'}
          </Text>
        </View>

        {/* Created Date */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons 
            name="calendar" 
            size={20} 
            color={getColor('textSecondary', isDark)} 
          />
          <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark) }}>
            Miembro desde {new Date(provider.created_at).toLocaleDateString('es-ES', {
              year: 'numeric',
              month: 'long',
            })}
          </Text>
        </View>

        {/* Avatar URL if exists */}
        {provider.avatar_url && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Ionicons 
              name="image" 
              size={20} 
              color={getColor('textSecondary', isDark)} 
            />
            <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark) }}>
              Foto de perfil configurada
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};
