import React, { useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContainer } from '@/components/common/AppContainer';
import { useProviderDetail } from '@/hooks/providers/useProviders';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { showError, showInfo } from '@/utils/notifications';

interface ProviderDetailScreenSimpleProps {
  providerId: string;
  onBack: () => void;
}

export const ProviderDetailScreenSimple: React.FC<ProviderDetailScreenSimpleProps> = ({ 
  providerId, 
  onBack 
}) => {
  const { isDark } = useTheme();

  const {
    data: provider,
    isLoading,
    isError,
    error,
    refetch,
  } = useProviderDetail(providerId);

  // Ensure provider data is properly structured
  const safeProvider = provider ? {
    ...provider,
    services: provider.services || [],
    categories: provider.categories || [],
    reviews: provider.reviews || [],
  } : null;

  const handleContactPress = useCallback(() => {
    if (safeProvider?.user.phone) {
      showInfo('Función de llamada próximamente disponible');
    } else {
      showError('No hay número de teléfono disponible');
    }
  }, [safeProvider]);

  const handleMessagePress = useCallback(() => {
    showInfo('Función de mensajería próximamente disponible');
  }, []);

  const handleFavoritePress = useCallback(() => {
    showInfo('Función de favoritos próximamente disponible');
  }, []);

  const handleSharePress = useCallback(() => {
    showInfo('Función de compartir próximamente disponible');
  }, []);

  const formatRating = (rating: string | number): string => {
    const numRating = typeof rating === 'string' ? parseFloat(rating) : rating;
    return numRating.toFixed(1);
  };

  const getRatingColor = (rating: string | number): string => {
    const numRating = typeof rating === 'string' ? parseFloat(rating) : rating;
    if (numRating >= 4.5) return getColor('success', isDark);
    if (numRating >= 3.5) return getColor('warning', isDark);
    return getColor('error', isDark);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <AppContainer>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: getColor('surface', isDark),
          borderBottomWidth: 1,
          borderBottomColor: getColor('border', isDark),
        }}>
          <TouchableOpacity
            onPress={onBack}
            style={{
              padding: 8,
              borderRadius: 8,
              marginRight: 16,
            }}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={getColor('text', isDark)}
            />
          </TouchableOpacity>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: getColor('text', isDark),
          }}>
            Detalle del Proveedor
          </Text>
        </View>
        
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: getColor('text', isDark) }}>Cargando...</Text>
        </View>
      </AppContainer>
    );
  }

  if (isError || !safeProvider) {
    return (
      <AppContainer>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: getColor('surface', isDark),
          borderBottomWidth: 1,
          borderBottomColor: getColor('border', isDark),
        }}>
          <TouchableOpacity
            onPress={onBack}
            style={{
              padding: 8,
              borderRadius: 8,
              marginRight: 16,
            }}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={getColor('text', isDark)}
            />
          </TouchableOpacity>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: getColor('text', isDark),
          }}>
            Detalle del Proveedor
          </Text>
        </View>
        
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <Ionicons
            name="alert-circle"
            size={48}
            color={getColor('error', isDark)}
          />
          <Text style={{
            color: getColor('text', isDark),
            fontSize: 16,
            textAlign: 'center',
            marginTop: 16,
          }}>
            {error?.message || 'Error al cargar el proveedor'}
          </Text>
          <TouchableOpacity
            onPress={() => refetch()}
            style={{
              backgroundColor: getColor('primary', isDark),
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderRadius: 8,
              marginTop: 16,
            }}
          >
            <Text style={{ color: 'white', fontWeight: '600' }}>
              Reintentar
            </Text>
          </TouchableOpacity>
        </View>
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: getColor('surface', isDark),
        borderBottomWidth: 1,
        borderBottomColor: getColor('border', isDark),
      }}>
        <TouchableOpacity
          onPress={onBack}
          style={{
            padding: 8,
            borderRadius: 8,
            marginRight: 16,
          }}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={getColor('text', isDark)}
          />
        </TouchableOpacity>
        <Text style={{
          fontSize: 18,
          fontWeight: '600',
          color: getColor('text', isDark),
        }}>
          {safeProvider.user.full_name}
        </Text>
      </View>
      
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{
          padding: 20,
          backgroundColor: getColor('surface', isDark),
          borderBottomWidth: 1,
          borderBottomColor: getColor('border', isDark),
        }}>
          <View style={{ flexDirection: 'row', marginBottom: 16 }}>
            <View style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: getColor('borderLight', isDark),
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 16,
            }}>
              <Ionicons
                name="person"
                size={40}
                color={getColor('textSecondary', isDark)}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: getColor('text', isDark),
                marginBottom: 4,
              }}>
                {safeProvider.user.full_name}
              </Text>
              
              <Text style={{
                fontSize: 14,
                color: getColor('textSecondary', isDark),
                marginBottom: 8,
              }}>
                {safeProvider.city.name}, {safeProvider.province.name}
              </Text>

              {/* Rating */}
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons
                  name="star"
                  size={16}
                  color={getRatingColor(safeProvider.rating_avg)}
                />
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: getRatingColor(safeProvider.rating_avg),
                  marginLeft: 4,
                }}>
                  {formatRating(safeProvider.rating_avg)}
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: getColor('textSecondary', isDark),
                  marginLeft: 4,
                }}>
                  ({safeProvider.rating_count} reseñas)
                </Text>
              </View>
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <TouchableOpacity
              onPress={handleContactPress}
              style={{
                flex: 1,
                backgroundColor: getColor('primary', isDark),
                paddingVertical: 12,
                borderRadius: 8,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <Ionicons name="call" size={16} color="white" />
              <Text style={{ color: 'white', fontWeight: '600' }}>
                Llamar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleMessagePress}
              style={{
                flex: 1,
                backgroundColor: getColor('surface', isDark),
                borderWidth: 1,
                borderColor: getColor('border', isDark),
                paddingVertical: 12,
                borderRadius: 8,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <Ionicons
                name="chatbubble"
                size={16}
                color={getColor('text', isDark)}
              />
              <Text style={{
                color: getColor('text', isDark),
                fontWeight: '600',
              }}>
                Mensaje
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 12,
          }}>
            <TouchableOpacity
              onPress={handleFavoritePress}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderRadius: 6,
                backgroundColor: getColor('borderLight', isDark),
              }}
            >
              <Ionicons
                name="heart-outline"
                size={16}
                color={getColor('textSecondary', isDark)}
              />
              <Text style={{
                fontSize: 12,
                color: getColor('textSecondary', isDark),
              }}>
                Favorito
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSharePress}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderRadius: 6,
                backgroundColor: getColor('borderLight', isDark),
              }}
            >
              <Ionicons
                name="share-outline"
                size={16}
                color={getColor('textSecondary', isDark)}
              />
              <Text style={{
                fontSize: 12,
                color: getColor('textSecondary', isDark),
              }}>
                Compartir
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {safeProvider.description && (
          <View style={{
            padding: 20,
            backgroundColor: getColor('surface', isDark),
            borderBottomWidth: 1,
            borderBottomColor: getColor('border', isDark),
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: getColor('text', isDark),
              marginBottom: 12,
            }}>
              Sobre mí
            </Text>
            <Text style={{
              fontSize: 14,
              color: getColor('text', isDark),
              lineHeight: 20,
            }}>
              {safeProvider.description}
            </Text>
          </View>
        )}

        <View style={{
          padding: 20,
          backgroundColor: getColor('surface', isDark),
          borderBottomWidth: 1,
          borderBottomColor: getColor('border', isDark),
        }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: getColor('text', isDark),
            marginBottom: 16,
          }}>
            Información
          </Text>
          
          <View style={{ flexDirection: 'row', gap: 20 }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: getColor('primary', isDark),
              }}>
                {safeProvider.years_of_experience}
              </Text>
              <Text style={{
                fontSize: 12,
                color: getColor('textSecondary', isDark),
              }}>
                Años de experiencia
              </Text>
            </View>

            <View style={{ alignItems: 'center' }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: getColor('primary', isDark),
              }}>
                {safeProvider.services?.length || 0}
              </Text>
              <Text style={{
                fontSize: 12,
                color: getColor('textSecondary', isDark),
              }}>
                Servicios
              </Text>
            </View>

            <View style={{ alignItems: 'center' }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: getColor('primary', isDark),
              }}>
                {safeProvider.categories?.length || 0}
              </Text>
              <Text style={{
                fontSize: 12,
                color: getColor('textSecondary', isDark),
              }}>
                Categorías
              </Text>
            </View>

            <View style={{ alignItems: 'center' }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: getColor('primary', isDark),
              }}>
                {safeProvider.reviews?.length || 0}
              </Text>
              <Text style={{
                fontSize: 12,
                color: getColor('textSecondary', isDark),
              }}>
                Reseñas
              </Text>
            </View>
          </View>

          {safeProvider.is_verified && (
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              marginTop: 16,
              padding: 12,
              backgroundColor: getColor('success', isDark),
              borderRadius: 8,
            }}>
              <Ionicons name="checkmark-circle" size={20} color="white" />
              <Text style={{ color: 'white', fontWeight: '600' }}>
                Proveedor verificado
              </Text>
            </View>
          )}
        </View>

        {safeProvider.services && safeProvider.services.length > 0 && (
          <View style={{
            padding: 20,
            backgroundColor: getColor('surface', isDark),
            borderBottomWidth: 1,
            borderBottomColor: getColor('border', isDark),
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: getColor('text', isDark),
              marginBottom: 16,
            }}>
              Servicios ({safeProvider.services.length})
            </Text>
            
            {safeProvider.services.map((service) => (
              <View
                key={service.id}
                style={{
                  padding: 16,
                  backgroundColor: getColor('background', isDark),
                  borderRadius: 8,
                  marginBottom: 12,
                }}
              >
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                }}>
                  <Text style={{
                    fontSize: 16,
                    fontWeight: '600',
                    color: getColor('text', isDark),
                  }}>
                    {service.name}
                  </Text>
                </View>
                
                <Text style={{
                  fontSize: 14,
                  color: getColor('textSecondary', isDark),
                  lineHeight: 20,
                }}>
                  {service.description}
                </Text>
              </View>
            ))}
          </View>
        )}

        {safeProvider.categories && safeProvider.categories.length > 0 && (
          <View style={{
            padding: 20,
            backgroundColor: getColor('surface', isDark),
            borderBottomWidth: 1,
            borderBottomColor: getColor('border', isDark),
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: getColor('text', isDark),
              marginBottom: 16,
            }}>
              Categorías ({safeProvider.categories.length})
            </Text>
            
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {safeProvider.categories.map((category) => (
                <View
                  key={category.id}
                  style={{
                    backgroundColor: getColor('primary', isDark),
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 16,
                  }}
                >
                  <Text style={{
                    fontSize: 12,
                    color: 'white',
                    fontWeight: '500',
                  }}>
                    {category.name}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {safeProvider.reviews && safeProvider.reviews.length > 0 && (
          <View style={{
            padding: 20,
            backgroundColor: getColor('surface', isDark),
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: getColor('text', isDark),
              marginBottom: 16,
            }}>
              Reseñas ({safeProvider.reviews.length})
            </Text>
            
            {safeProvider.reviews.map((review) => (
              <View
                key={review.id}
                style={{
                  padding: 16,
                  backgroundColor: getColor('background', isDark),
                  borderRadius: 8,
                  marginBottom: 12,
                }}
              >
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                }}>
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: getColor('text', isDark),
                  }}>
                    {review.reviewer_name}
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Ionicons
                      name="star"
                      size={14}
                      color={getRatingColor(review.rating)}
                    />
                    <Text style={{
                      fontSize: 14,
                      fontWeight: '600',
                      color: getRatingColor(review.rating),
                    }}>
                      {review.rating}
                    </Text>
                  </View>
                </View>
                
                {review.comment && (
                  <Text style={{
                    fontSize: 14,
                    color: getColor('text', isDark),
                    lineHeight: 20,
                    marginBottom: 8,
                  }}>
                    {review.comment}
                  </Text>
                )}
                
                <Text style={{
                  fontSize: 12,
                  color: getColor('textSecondary', isDark),
                }}>
                  {formatDate(review.created_at)}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </AppContainer>
  );
};
