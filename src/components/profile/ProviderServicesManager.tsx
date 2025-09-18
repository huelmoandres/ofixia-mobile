import React, { useMemo, useState } from 'react';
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

interface ProviderServicesManagerProps {
  providerId: string;
  initiallySelectedServiceIds: string[];
  onClose: () => void;
}

export const ProviderServicesManager: React.FC<ProviderServicesManagerProps> = ({
  providerId,
  initiallySelectedServiceIds,
  onClose,
}) => {
  const { isDark } = useTheme();
  const [selectedServiceIds, setSelectedServiceIds] = useState<Set<string>>(
    () => new Set(initiallySelectedServiceIds)
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [showCategoryRequestModal, setShowCategoryRequestModal] = useState(false);
  const [showServiceRequestModal, setShowServiceRequestModal] = useState(false);

  const { data: categories, isLoading: loadingCategories } = useCategories();
  const { data: categoryServices, isLoading: loadingServices } = useCategoryServices(selectedCategory);
  const assignServicesMutation = useProviderServicesMutation(providerId);

  const totalSelected = useMemo(() => selectedServiceIds.size, [selectedServiceIds]);

  const toggleService = (serviceId: string) => {
    setSelectedServiceIds(prev => {
      const next = new Set(prev);
      if (next.has(serviceId)) {
        next.delete(serviceId);
      } else {
        next.add(serviceId);
      }
      return next;
    });
  };

  const handleSave = async () => {
    try {
      await assignServicesMutation.mutateAsync(Array.from(selectedServiceIds));
      onClose();
    } catch (error) {
      // handled in mutation
    }
  };

  const handleCategoryRequestSuccess = () => {
    // Refresh categories after successful request
    // The categories query will be invalidated automatically
  };

  const handleServiceRequestSuccess = () => {
    // Refresh services after successful request
    // The services query will be invalidated automatically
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
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="construct" size={18} color={getColor('primary', isDark)} />
          <Text style={{ fontSize: 16, fontWeight: '600', color: getColor('text', isDark) }}>Gestionar servicios</Text>
        </View>
        <Button variant="ghost" size="sm" onPress={onClose}>
          <Text style={{ color: getColor('primary', isDark) }}>Cerrar</Text>
        </Button>
      </View>

      <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark), marginBottom: 12 }}>
        Selecciona los servicios que brindas. Las categorías se asignarán automáticamente según los servicios.
      </Text>

      {/* Categories */}
      <View style={{ marginBottom: 12 }}>
        <Text style={{ fontSize: 14, fontWeight: '500', color: getColor('text', isDark), marginBottom: 8 }}>Categorías</Text>
        {loadingCategories ? (
          <View style={{ alignItems: 'center', paddingVertical: 12 }}>
            <ActivityIndicator color={getColor('primary', isDark)} />
          </View>
        ) : (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {(categories || []).map((category: Category) => (
                  <Button
                    key={category.id}
                    size="sm"
                    variant={selectedCategory === category.id ? 'primary' : 'outline'}
                    onPress={() => setSelectedCategory(category.id)}
                  >
                    <Text style={{ color: selectedCategory === category.id ? 'white' : getColor('primary', isDark) }}>{category.name}</Text>
                  </Button>
                ))}
              </View>
            </ScrollView>
            
            {/* Request new category button */}
            <View style={{ marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: getColor('border', isDark) }}>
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
          </>
        )}
      </View>

      {/* Services */}
      {selectedCategory ? (
        <View>
          <Text style={{ fontSize: 14, fontWeight: '500', color: getColor('text', isDark), marginBottom: 8 }}>Servicios</Text>
          {loadingServices ? (
            <View style={{ alignItems: 'center', paddingVertical: 12 }}>
              <ActivityIndicator color={getColor('primary', isDark)} />
            </View>
          ) : (
            <>
              <ScrollView style={{ maxHeight: 260 }}>
                <View style={{ gap: 8 }}>
                  {(categoryServices || []).map((service: Service) => {
                    const isSelected = selectedServiceIds.has(service.id);
                    return (
                      <Button
                        key={service.id}
                        size="sm"
                        variant={isSelected ? 'primary' : 'outline'}
                        onPress={() => toggleService(service.id)}
                        style={{ justifyContent: 'flex-start' }}
                      >
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                          <Ionicons name={isSelected ? 'checkmark-circle' : 'ellipse-outline'} size={16} color={isSelected ? 'white' : getColor('primary', isDark)} />
                          <Text style={{ color: isSelected ? 'white' : getColor('text', isDark) }}>{service.name}</Text>
                        </View>
                      </Button>
                    );
                  })}
                </View>
              </ScrollView>
              
              {/* Request new service button */}
              <View style={{ marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: getColor('border', isDark) }}>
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
            </>
          )}
        </View>
      ) : (
        <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark) }}>Elige una categoría para ver sus servicios.</Text>
      )}

      {/* Footer */}
      <View style={{ marginTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark) }}>
          Seleccionados: {totalSelected}
        </Text>
        <Button size="md" disabled={assignServicesMutation.isPending} onPress={handleSave}>
          {assignServicesMutation.isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={{ color: 'white', fontWeight: '600' }}>Guardar cambios</Text>
          )}
        </Button>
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
    </View>
  );
};
