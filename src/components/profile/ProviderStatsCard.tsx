import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

interface ProviderStats {
  services_count: number;
  categories_count: number;
  reviews_count: number;
  average_rating: number;
}

interface ProviderStatsCardProps {
  stats: ProviderStats;
}

export const ProviderStatsCard: React.FC<ProviderStatsCardProps> = ({
  stats,
}) => {
  const { isDark } = useTheme();

  const formatRating = (rating: number) => {
    return rating.toFixed(1);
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
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
      }}>
        <Ionicons 
          name="stats-chart" 
          size={24} 
          color={getColor('primary', isDark)} 
        />
        <Text style={{
          fontSize: 18,
          fontWeight: '600',
          color: getColor('text', isDark),
        }}>
          Estadísticas
        </Text>
      </View>

      {/* Stats Grid */}
      <View style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
      }}>
        {/* Services Count */}
        <View style={{
          flex: 1,
          minWidth: '45%',
          backgroundColor: getColor('background', isDark),
          borderRadius: 8,
          padding: 12,
          alignItems: 'center',
        }}>
          <Ionicons 
            name="construct" 
            size={24} 
            color={getColor('primary', isDark)} 
          />
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: getColor('text', isDark),
            marginTop: 4,
          }}>
            {stats.services_count}
          </Text>
          <Text style={{
            fontSize: 12,
            color: getColor('textSecondary', isDark),
            textAlign: 'center',
          }}>
            Servicios
          </Text>
        </View>

        {/* Categories Count */}
        <View style={{
          flex: 1,
          minWidth: '45%',
          backgroundColor: getColor('background', isDark),
          borderRadius: 8,
          padding: 12,
          alignItems: 'center',
        }}>
          <Ionicons 
            name="grid" 
            size={24} 
            color={getColor('success', isDark)} 
          />
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: getColor('text', isDark),
            marginTop: 4,
          }}>
            {stats.categories_count}
          </Text>
          <Text style={{
            fontSize: 12,
            color: getColor('textSecondary', isDark),
            textAlign: 'center',
          }}>
            Categorías
          </Text>
        </View>

        {/* Reviews Count */}
        <View style={{
          flex: 1,
          minWidth: '45%',
          backgroundColor: getColor('background', isDark),
          borderRadius: 8,
          padding: 12,
          alignItems: 'center',
        }}>
          <Ionicons 
            name="chatbubbles" 
            size={24} 
            color={getColor('warning', isDark)} 
          />
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: getColor('text', isDark),
            marginTop: 4,
          }}>
            {stats.reviews_count}
          </Text>
          <Text style={{
            fontSize: 12,
            color: getColor('textSecondary', isDark),
            textAlign: 'center',
          }}>
            Reseñas
          </Text>
        </View>

        {/* Average Rating */}
        <View style={{
          flex: 1,
          minWidth: '45%',
          backgroundColor: getColor('background', isDark),
          borderRadius: 8,
          padding: 12,
          alignItems: 'center',
        }}>
          <Ionicons 
            name="star" 
            size={24} 
            color={getColor('warning', isDark)} 
          />
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: getColor('text', isDark),
            marginTop: 4,
          }}>
            {formatRating(stats.average_rating)}
          </Text>
          <Text style={{
            fontSize: 12,
            color: getColor('textSecondary', isDark),
            textAlign: 'center',
          }}>
            Calificación
          </Text>
        </View>
      </View>
    </View>
  );
};
