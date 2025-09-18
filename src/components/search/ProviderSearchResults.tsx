import React from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { ProviderWithUser, ProviderSearchFilters } from '@/types/providers';
import { ProviderCard } from '@/components/search/ProviderCard';

interface ProviderSearchResultsProps {
  data: ProviderWithUser[];
  isLoading: boolean;
  isError: boolean;
  error?: string;
  total: number;
  currentPage: number;
  totalPages: number;
  onProviderPress: (providerId: string) => void;
  onLoadMore: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  onPageChange?: (page: number) => void; // New prop for pagination
  size?: 'sm' | 'md' | 'lg';
}

export const ProviderSearchResults: React.FC<ProviderSearchResultsProps> = ({
  data,
  isLoading,
  isError,
  error,
  total,
  currentPage,
  totalPages,
  onProviderPress,
  onLoadMore,
  onRefresh,
  isRefreshing,
  onPageChange,
  size = 'sm'
}) => {
  const { isDark } = useTheme();

  const renderProvider = ({ item }: { item: ProviderWithUser }) => (
    <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
      <ProviderCard
        provider={item}
        onPress={onProviderPress}
        size={size}
      />
    </View>
  );

  const renderEmptyState = () => (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 60,
    }}>
      <Ionicons
        name="search"
        size={64}
        color={getColor('textMuted', isDark)}
      />
      <Text style={{
        fontSize: 18,
        fontWeight: '600',
        color: getColor('text', isDark),
        marginTop: 16,
        textAlign: 'center',
      }}>
        No se encontraron proveedores
      </Text>
      <Text style={{
        fontSize: 14,
        color: getColor('textSecondary', isDark),
        marginTop: 8,
        textAlign: 'center',
        paddingHorizontal: 32,
      }}>
        Intenta ajustar tus filtros de búsqueda o buscar con términos diferentes
      </Text>
    </View>
  );

  const renderErrorState = () => (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 60,
    }}>
      <Ionicons
        name="alert-circle"
        size={64}
        color={getColor('error', isDark)}
      />
      <Text style={{
        fontSize: 18,
        fontWeight: '600',
        color: getColor('text', isDark),
        marginTop: 16,
        textAlign: 'center',
      }}>
        Error al cargar resultados
      </Text>
      <Text style={{
        fontSize: 14,
        color: getColor('textSecondary', isDark),
        marginTop: 8,
        textAlign: 'center',
        paddingHorizontal: 32,
      }}>
        {error || 'Hubo un problema al buscar proveedores. Intenta nuevamente.'}
      </Text>
      <TouchableOpacity
        onPress={onRefresh}
        style={{
          backgroundColor: getColor('primary', isDark),
          paddingHorizontal: 24,
          paddingVertical: 12,
          borderRadius: 8,
          marginTop: 16,
        }}
      >
        <Text style={{
          fontSize: 14,
          fontWeight: '600',
          color: 'white',
        }}>
          Reintentar
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderLoadingState = () => (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 60,
    }}>
      <ActivityIndicator size="large" color={getColor('primary', isDark)} />
      <Text style={{
        fontSize: 16,
        color: getColor('textSecondary', isDark),
        marginTop: 16,
      }}>
        Buscando proveedores...
      </Text>
    </View>
  );

  const renderPaginationControls = () => {
    if (totalPages <= 1 || !onPageChange) return null;

    return (
      <View style={{
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: getColor('border', isDark),
        backgroundColor: getColor('surface', isDark),
      }}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          {/* Previous Page Button */}
                      <TouchableOpacity
              onPress={() => {
                const prevPage = Number(currentPage) - 1;
                onPageChange(prevPage);
              }}
              disabled={Number(currentPage) <= 1}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: 6,
              backgroundColor: Number(currentPage) <= 1 
                ? getColor('border', isDark) 
                : getColor('primary', isDark),
              opacity: Number(currentPage) <= 1 ? 0.5 : 1,
            }}
          >
            <Ionicons
              name="chevron-back"
              size={16}
              color={currentPage <= 1 
                ? getColor('textMuted', isDark) 
                : 'white'
              }
            />
            <Text style={{
              marginLeft: 4,
              fontSize: 14,
              fontWeight: '500',
              color: Number(currentPage) <= 1 
                ? getColor('textMuted', isDark) 
                : 'white'
            }}>
              Anterior
            </Text>
          </TouchableOpacity>

          {/* Page Info */}
          <Text style={{
            fontSize: 14,
            color: getColor('textSecondary', isDark),
            fontWeight: '500',
          }}>
            Página {currentPage} de {totalPages}
          </Text>

          {/* Next Page Button */}
                      <TouchableOpacity
              onPress={() => {
                const nextPage = Number(currentPage) + 1;
                onPageChange(nextPage);
              }}
              disabled={Number(currentPage) >= totalPages}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: 6,
              backgroundColor: Number(currentPage) >= totalPages 
                ? getColor('border', isDark) 
                : getColor('primary', isDark),
              opacity: Number(currentPage) >= totalPages ? 0.5 : 1,
            }}
          >
            <Text style={{
              marginRight: 4,
              fontSize: 14,
              fontWeight: '500',
              color: Number(currentPage) >= totalPages 
                ? getColor('textMuted', isDark) 
                : 'white'
            }}>
              Siguiente
            </Text>
            <Ionicons
              name="chevron-forward"
              size={16}
              color={currentPage >= totalPages 
                ? getColor('textMuted', isDark) 
                : 'white'
              }
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderFooter = () => {
    if (isLoading && data.length > 0) {
      return (
        <View style={{
          paddingVertical: 20,
          alignItems: 'center',
        }}>
          <ActivityIndicator size="small" color={getColor('primary', isDark)} />
          <Text style={{
            fontSize: 14,
            color: getColor('textSecondary', isDark),
            marginTop: 8,
          }}>
            Cargando más resultados...
          </Text>
        </View>
      );
    }
    return null;
  };

  const renderHeader = () => {
    if (data.length > 0) {
      return (
        <View style={{
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: getColor('border', isDark),
        }}>
          <Text style={{
            fontSize: 14,
            color: getColor('textSecondary', isDark),
          }}>
            {total} proveedor{total !== 1 ? 'es' : ''} encontrado{total !== 1 ? 's' : ''}
            {totalPages > 1 && ` • Página ${currentPage} de ${totalPages}`}
          </Text>
        </View>
      );
    }
    return null;
  };

  if (isLoading && data.length === 0) {
    return renderLoadingState();
  }

  if (isError) {
    return renderErrorState();
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={data}
        renderItem={renderProvider}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyState}
        ListFooterComponent={renderFooter}
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.1}
        onRefresh={onRefresh}
        refreshing={isRefreshing}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: 20,
          paddingTop: 8,
        }}
      />
      {renderPaginationControls()}
    </View>
  );
};
