import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { ServicesByCategory } from '@/types/services';

interface ProviderServicesCardProps {
  servicesByCategory: ServicesByCategory[];
  onEdit?: () => void;
}

export const ProviderServicesCard: React.FC<ProviderServicesCardProps> = ({
  servicesByCategory,
  onEdit,
}) => {
  const { isDark } = useTheme();
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const toggleCategory = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const totalServices = servicesByCategory.reduce(
    (total, category) => total + category.services.length, 
    0
  );

  if (servicesByCategory.length === 0) {
    return (
      <View style={{
        backgroundColor: getColor('surface', isDark),
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: getColor('border', isDark),
        marginBottom: 16,
      }}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Ionicons 
              name="construct" 
              size={24} 
              color={getColor('primary', isDark)} 
            />
            <Text style={{
              fontSize: 18,
              fontWeight: '600',
              color: getColor('text', isDark),
            }}>
              Servicios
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
        
        <View style={{
          alignItems: 'center',
          paddingVertical: 24,
        }}>
          <Ionicons 
            name="construct-outline" 
            size={48} 
            color={getColor('textMuted', isDark)} 
          />
          <Text style={{
            fontSize: 16,
            color: getColor('textSecondary', isDark),
            marginTop: 12,
            textAlign: 'center',
          }}>
            No hay servicios configurados
          </Text>
          <Text style={{
            fontSize: 14,
            color: getColor('textMuted', isDark),
            marginTop: 4,
            textAlign: 'center',
          }}>
            Agrega servicios para que los clientes puedan encontrarte
          </Text>
        </View>
      </View>
    );
  }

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
            name="construct" 
            size={24} 
            color={getColor('primary', isDark)} 
          />
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: getColor('text', isDark),
          }}>
            Servicios ({totalServices})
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

      {/* Services by Category */}
      <ScrollView style={{ maxHeight: 400 }}>
        <View style={{ gap: 12 }}>
          {servicesByCategory.map((categoryData) => {
            const isExpanded = expandedCategories.has(categoryData.category.id);
            
            return (
              <View
                key={categoryData.category.id}
                style={{
                  borderWidth: 1,
                  borderColor: getColor('borderLight', isDark),
                  borderRadius: 8,
                  overflow: 'hidden',
                }}
              >
                {/* Category Header */}
                <TouchableOpacity
                  onPress={() => toggleCategory(categoryData.category.id)}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 12,
                    backgroundColor: getColor('background', isDark),
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: '600',
                      color: getColor('text', isDark),
                    }}>
                      {categoryData.category.name}
                    </Text>
                    <Text style={{
                      fontSize: 12,
                      color: getColor('textSecondary', isDark),
                      marginTop: 2,
                    }}>
                      {categoryData.services.length} servicio{categoryData.services.length !== 1 ? 's' : ''}
                    </Text>
                  </View>
                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={getColor('textSecondary', isDark)}
                  />
                </TouchableOpacity>

                {/* Services List */}
                {isExpanded && (
                  <View style={{ padding: 12, gap: 8 }}>
                    {categoryData.services.map((service) => (
                      <View
                        key={service.id}
                        style={{
                          padding: 12,
                          backgroundColor: getColor('surface', isDark),
                          borderRadius: 6,
                          borderLeftWidth: 3,
                          borderLeftColor: getColor('primary', isDark),
                        }}
                      >
                        <Text style={{
                          fontSize: 14,
                          fontWeight: '500',
                          color: getColor('text', isDark),
                          marginBottom: 4,
                        }}>
                          {service.name}
                        </Text>
                        <Text style={{
                          fontSize: 12,
                          color: getColor('textSecondary', isDark),
                          lineHeight: 16,
                        }}>
                          {service.description}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};
