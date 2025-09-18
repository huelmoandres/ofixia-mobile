import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { useCreateCategoryRequest } from '@/hooks/requests/useCategoryRequests';
import { SimpleModal } from '@/components/common/SimpleModal';
import { FormField } from '@/components/common/FormField';
import { ModalActions } from '@/components/common/ModalActions';

interface CreateCategoryRequestModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const CreateCategoryRequestModal: React.FC<CreateCategoryRequestModalProps> = ({
  isVisible,
  onClose,
  onSuccess,
}) => {
  const { isDark } = useTheme();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const createCategoryRequest = useCreateCategoryRequest();

  const handleSubmit = useCallback(async () => {
    if (!name.trim() || !description.trim()) {
      return;
    }

    try {
      await createCategoryRequest.mutateAsync({
        name: name.trim(),
        description: description.trim(),
      });
      
      // Reset form
      setName('');
      setDescription('');
      
      onSuccess?.();
      onClose();
    } catch (error) {
      // Error handling is done in the mutation hook
    }
  }, [name, description, createCategoryRequest, onSuccess, onClose]);

  const handleClose = useCallback(() => {
    if (!createCategoryRequest.isPending) {
      setName('');
      setDescription('');
      onClose();
    }
  }, [createCategoryRequest.isPending, onClose]);

  const handleNameChange = useCallback((text: string) => {
    setName(text);
  }, []);

  const handleDescriptionChange = useCallback((text: string) => {
    setDescription(text);
  }, []);

  const isFormValid = name.trim() && description.trim();

  return (
    <SimpleModal
      isVisible={isVisible}
      onClose={handleClose}
      title="Solicitar Nueva Categoría"
      icon="add-circle"
      closeButtonDisabled={createCategoryRequest.isPending}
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
            ¿No encuentras la categoría que buscas? Solicita una nueva categoría y la evaluaremos para agregarla a la plataforma.
          </Text>
        </View>

        {/* Form Fields */}
        <FormField
          label="Nombre de la categoría"
          required
          placeholder="Ej: Carpintería de Muebles"
          value={name}
          onChangeText={handleNameChange}
          maxLength={100}
          editable={!createCategoryRequest.isPending}
        />

        <FormField
          label="Descripción"
          required
          placeholder="Describe qué servicios incluiría esta categoría..."
          value={description}
          onChangeText={handleDescriptionChange}
          multiline
          numberOfLines={4}
          maxLength={500}
          editable={!createCategoryRequest.isPending}
          style={{ minHeight: 100, textAlignVertical: 'top' }}
          helperText={`${description.length}/500 caracteres`}
        />

        {/* Actions */}
        <ModalActions
          onCancel={handleClose}
          onConfirm={handleSubmit}
          cancelText="Cancelar"
          confirmText="Enviar Solicitud"
          isLoading={createCategoryRequest.isPending}
          isConfirmDisabled={!isFormValid}
        />
      </ScrollView>
    </SimpleModal>
  );
};
