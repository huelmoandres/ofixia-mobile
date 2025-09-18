import React, { useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { Button } from '@/components/common/Button';
import { useCategories } from '@/hooks/categories/useCategories';
import { useCategoryServices } from '@/hooks/categories/useCategoryServices';
import { useProviderServicesMutation } from '@/hooks/providers/useProviderServicesMutation';
import { Category, Service } from '@/types/services';
import { CreateCategoryRequestModal } from '@/components/requests/CreateCategoryRequestModal';
import { CreateServiceRequestModal } from '@/components/requests/CreateServiceRequestModal';

interface ProviderSetupCardProps {
  providerId: string;
  onSetupComplete?: () => void;
}

export const ProviderSetupCard: React.FC<ProviderSetupCardProps> = ({ 
  providerId, 
  onSetupComplete 
}) => {
  const { isDark } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [step, setStep] = useState<'category' | 'services'>('category');
  const [showCategoryRequestModal, setShowCategoryRequestModal] = useState(false);
  const [showServiceRequestModal, setShowServiceRequestModal] = useState(false);

  const { data: categories, isLoading: loadingCategories } = useCategories();
  const { data: categoryServices, isLoading: loadingServices } = useCategoryServices(selectedCategory);
  
  const assignServicesMutation = useProviderServicesMutation(providerId);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setStep('services');
  };

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleAssignServices = async () => {
    if (selectedServices.length === 0) return;

    try {
      // Assign services (backend will automatically assign categories)
      await assignServicesMutation.mutateAsync(selectedServices);
      
      onSetupComplete?.();
    } catch (error) {
      // Error handling is done in the mutation hooks
    }
  };

  const handleBackToCategories = () => {
    setStep('category');
    setSelectedCategory('');
    setSelectedServices([]);
  };

  const handleCategoryRequestSuccess = () => {
    // Refresh categories after successful request
    // The categories query will be invalidated automatically
  };

  const handleServiceRequestSuccess = () => {
    // Refresh services after successful request
    // The services query will be invalidated automatically
  };

  if (loadingCategories) {
    return (
      <View style={{
        backgroundColor: getColor('surface', isDark),
        borderRadius: 12,
        padding: 24,
        borderWidth: 1,
        borderColor: getColor('border', isDark),
        marginBottom: 16,
        alignItems: 'center',
      }}>
        <ActivityIndicator color={getColor('primary', isDark)} size="large" />
        <Text style={{
          fontSize: 16,
          color: getColor('textSecondary', isDark),
          marginTop: 16,
        }}>
          Cargando categorías...
        </Text>
      </View>
    );
  }

  return (
    <>
      <View style={{
        backgroundColor: getColor('surface', isDark),
        borderRadius: 12,
        padding: 20,
        borderWidth: 1,
        borderColor: getColor('border', isDark),
        marginBottom: 16,
      }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <View style={{
          backgroundColor: getColor('warning', isDark),
          borderRadius: 20,
          width: 40,
          height: 40,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Ionicons name="warning" size={20} color="white" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: getColor('text', isDark),
          }}>
            Configuración Requerida
          </Text>
          <Text style={{
            fontSize: 14,
            color: getColor('textSecondary', isDark),
            marginTop: 2,
          }}>
            Selecciona servicios para aparecer en las búsquedas (categorías automáticas)
          </Text>
        </View>
      </View>

      {/* Step Indicator */}
      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 20,
        gap: 8,
      }}>
        <View style={{
          backgroundColor: step === 'category' ? getColor('primary', isDark) : getColor('border', isDark),
          borderRadius: 12,
          paddingHorizontal: 12,
          paddingVertical: 6,
        }}>
          <Text style={{
            fontSize: 12,
            fontWeight: '600',
            color: step === 'category' ? 'white' : getColor('textSecondary', isDark),
          }}>
            Paso 1: Categoría
          </Text>
        </View>
        <Ionicons 
          name="chevron-forward" 
          size={16} 
          color={getColor('textSecondary', isDark)} 
        />
        <View style={{
          backgroundColor: step === 'services' ? getColor('primary', isDark) : getColor('border', isDark),
          borderRadius: 12,
          paddingHorizontal: 12,
          paddingVertical: 6,
        }}>
          <Text style={{
            fontSize: 12,
            fontWeight: '600',
            color: step === 'services' ? 'white' : getColor('textSecondary', isDark),
          }}>
            Paso 2: Servicios
          </Text>
        </View>
      </View>

                {/* Content */}
          {step === 'category' ? (
            <View>
              <Text style={{
                fontSize: 16,
                fontWeight: '500',
                color: getColor('text', isDark),
                marginBottom: 12,
              }}>
                Selecciona una categoría:
              </Text>
              
              <ScrollView style={{ maxHeight: 200 }}>
                <View style={{ gap: 8 }}>
                  {categories?.map((category: Category) => (
                    <Button
                      key={category.id}
                      size="sm"
                      variant="outline"
                      onPress={() => handleCategorySelect(category.id)}
                      style={{ 
                        justifyContent: 'flex-start',
                        borderColor: getColor('border', isDark),
                      }}
                    >
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Ionicons 
                          name="folder" 
                          size={16} 
                          color={getColor('primary', isDark)} 
                        />
                        <Text style={{ color: getColor('text', isDark) }}>
                          {category.name}
                        </Text>
                      </View>
                    </Button>
                  ))}
                </View>
              </ScrollView>

              {/* Request new category button */}
              <View style={{ marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: getColor('border', isDark) }}>
                <Text style={{
                  fontSize: 14,
                  color: getColor('textSecondary', isDark),
                  marginBottom: 8,
                  textAlign: 'center',
                }}>
                  ¿No encuentras tu categoría?
                </Text>
                <Button
                  size="sm"
                  variant="outline"
                  onPress={() => setShowCategoryRequestModal(true)}
                  style={{ 
                    justifyContent: 'center',
                    borderColor: getColor('border', isDark),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Ionicons 
                      name="add-circle" 
                      size={16} 
                      color={getColor('primary', isDark)} 
                    />
                    <Text style={{ color: getColor('primary', isDark) }}>
                      Solicitar nueva categoría
                    </Text>
                  </View>
                </Button>
              </View>
            </View>
          ) : (
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '500',
              color: getColor('text', isDark),
            }}>
              Selecciona servicios:
            </Text>
            <Button
              size="sm"
              variant="ghost"
              onPress={handleBackToCategories}
            >
              <Ionicons name="arrow-back" size={16} color={getColor('primary', isDark)} />
            </Button>
          </View>

          {loadingServices ? (
            <View style={{ alignItems: 'center', padding: 20 }}>
              <ActivityIndicator color={getColor('primary', isDark)} size="small" />
              <Text style={{
                fontSize: 14,
                color: getColor('textSecondary', isDark),
                marginTop: 8,
              }}>
                Cargando servicios...
              </Text>
            </View>
          ) : (
            <ScrollView style={{ maxHeight: 200 }}>
              <View style={{ gap: 8 }}>
                {categoryServices?.map((service: Service) => (
                  <Button
                    key={service.id}
                    size="sm"
                    variant={selectedServices.includes(service.id) ? "primary" : "outline"}
                    onPress={() => handleServiceToggle(service.id)}
                    style={{ 
                      justifyContent: 'flex-start',
                      borderColor: getColor('border', isDark),
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <Ionicons 
                        name={selectedServices.includes(service.id) ? "checkmark-circle" : "ellipse-outline"} 
                        size={16} 
                        color={selectedServices.includes(service.id) ? "white" : getColor('primary', isDark)} 
                      />
                      <Text style={{ 
                        color: selectedServices.includes(service.id) ? "white" : getColor('text', isDark) 
                      }}>
                        {service.name}
                      </Text>
                    </View>
                  </Button>
                ))}
              </View>
            </ScrollView>
          )}

          {selectedServices.length > 0 && (
            <View style={{ marginTop: 16 }}>
              <Button
                size="md"
                onPress={handleAssignServices}
                disabled={assignServicesMutation.isPending}
              >
                {assignServicesMutation.isPending ? (
                  <ActivityIndicator color="white" size="small" />
                ) : (
                  <Text style={{ color: 'white', fontWeight: '600' }}>
                    Asignar {selectedServices.length} servicio{selectedServices.length > 1 ? 's' : ''} (categorías automáticas)
                  </Text>
                )}
              </Button>
            </View>
          )}

          {/* Request new service button */}
          <View style={{ marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: getColor('border', isDark) }}>
            <Text style={{
              fontSize: 14,
              color: getColor('textSecondary', isDark),
              marginBottom: 8,
              textAlign: 'center',
            }}>
              ¿No encuentras el servicio que buscas?
            </Text>
            <Button
              size="sm"
              variant="outline"
              onPress={() => setShowServiceRequestModal(true)}
              style={{ 
                justifyContent: 'center',
                borderColor: getColor('border', isDark),
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons 
                  name="construct" 
                  size={16} 
                  color={getColor('primary', isDark)} 
                />
                <Text style={{ color: getColor('primary', isDark) }}>
                  Solicitar nuevo servicio
                </Text>
              </View>
            </Button>
          </View>
        </View>
              )}
      </View>

      {/* Modals */}
      <CreateCategoryRequestModal
        isVisible={showCategoryRequestModal}
        onClose={() => setShowCategoryRequestModal(false)}
        onSuccess={handleCategoryRequestSuccess}
      />

      <CreateServiceRequestModal
        isVisible={showServiceRequestModal}
        onClose={() => setShowServiceRequestModal(false)}
        onSuccess={handleServiceRequestSuccess}
      />
    </>
  );
};
