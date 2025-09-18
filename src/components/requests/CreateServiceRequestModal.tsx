import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { useCreateServiceRequest } from '@/hooks/requests/useServiceRequests';
import { useCategories } from '@/hooks/categories/useCategories';
import { Modal } from '@/components/common/Modal';
import { FormField } from '@/components/common/FormField';
import { CategorySelector } from '@/components/common/CategorySelector';
import { ModalActions } from '@/components/common/ModalActions';

interface CreateServiceRequestModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const CreateServiceRequestModal: React.FC<CreateServiceRequestModalProps> = ({
  isVisible,
  onClose,
  onSuccess,
}) => {
  const { isDark } = useTheme();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');

  const createServiceRequest = useCreateServiceRequest();
  const { data: categories, isLoading: loadingCategories } = useCategories();

  const handleSubmit = useCallback(async () => {
    if (!name.trim() || !description.trim() || !selectedCategoryId) {
      return;
    }

    try {
      await createServiceRequest.mutateAsync({
        name: name.trim(),
        description: description.trim(),
        category_id: selectedCategoryId,
      });
      
      // Reset form
      setName('');
      setDescription('');
      setSelectedCategoryId('');
      
      onSuccess?.();
      onClose();
    } catch (error) {
      // Error handling is done in the mutation hook
    }
  }, [name, description, selectedCategoryId, createServiceRequest, onSuccess, onClose]);

  const handleClose = useCallback(() => {
    if (!createServiceRequest.isPending) {
      setName('');
      setDescription('');
      setSelectedCategoryId('');
      onClose();
    }
  }, [createServiceRequest.isPending, onClose]);

  const handleNameChange = useCallback((text: string) => {
    setName(text);
  }, []);

  const handleDescriptionChange = useCallback((text: string) => {
    setDescription(text);
  }, []);

  const handleCategorySelect = useCallback((categoryId: string) => {
    setSelectedCategoryId(categoryId);
  }, []);

  const isFormValid = name.trim() && description.trim() && selectedCategoryId;

  return (
    <Modal
      isVisible={isVisible}
      onClose={handleClose}
      title="Solicitar Nuevo Servicio"
      icon="construct"
      closeButtonDisabled={createServiceRequest.isPending}
    >
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Description */}
        <View style={{
          backgroundColor: getColor('primary', isDark),
          borderRadius: 12,
          padding: 16,
          marginBottom: 24,
        }}>
          <Text style={{
            fontSize: 16,
            color: 'white',
            lineHeight: 24,
            textAlign: 'center',
            fontWeight: '500',
          }}>
            ¿No encuentras el servicio que buscas? Solicita un nuevo servicio y lo evaluaremos para agregarlo a la plataforma.
          </Text>
        </View>

        {/* Category Selection */}
        <CategorySelector
          categories={categories || []}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={handleCategorySelect}
          isLoading={loadingCategories}
        />

        {/* Form Fields */}
        <FormField
          label="Nombre del servicio"
          required
          placeholder="Ej: Instalación de Aire Acondicionado Split"
          value={name}
          onChangeText={handleNameChange}
          maxLength={100}
          editable={!createServiceRequest.isPending}
        />

        <FormField
          label="Descripción"
          required
          placeholder="Describe en qué consiste este servicio..."
          value={description}
          onChangeText={handleDescriptionChange}
          multiline
          numberOfLines={4}
          maxLength={500}
          editable={!createServiceRequest.isPending}
          style={{ minHeight: 100, textAlignVertical: 'top' }}
          helperText={`${description.length}/500 caracteres`}
        />

        {/* Actions */}
        <ModalActions
          onCancel={handleClose}
          onConfirm={handleSubmit}
          cancelText="Cancelar"
          confirmText="Enviar Solicitud"
          isLoading={createServiceRequest.isPending}
          isConfirmDisabled={!isFormValid}
        />
      </ScrollView>
    </Modal>
  );
};
