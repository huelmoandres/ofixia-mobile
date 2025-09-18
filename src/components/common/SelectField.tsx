import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Control, Controller, FieldError } from 'react-hook-form';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

interface SelectOption {
  id: string;
  name: string;
}

interface SelectFieldProps {
  control: Control<any>;
  name: string;
  label: string;
  placeholder: string;
  options: SelectOption[];
  error?: FieldError;
  disabled?: boolean;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  control,
  name,
  label,
  placeholder,
  options,
  error,
  disabled = false,
}) => {
  const { isDark } = useTheme();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredOptions, setFilteredOptions] = useState<SelectOption[]>(options);
  const searchInputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredOptions(options);
    } else {
      const filtered = options.filter(option =>
        option.name.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredOptions(filtered);
    }
  }, [searchText, options]);

  const openModal = () => {
    if (!disabled) {
      setIsModalVisible(true);
      setSearchText('');
      // Focus search input after modal opens
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  };

  const closeModal = () => {
    setIsModalVisible(false);
    setSearchText('');
  };

  const renderOption = ({ item }: { item: SelectOption }) => (
    <TouchableOpacity
      style={[
        styles.optionItem,
        {
          backgroundColor: getColor('surface', isDark),
          borderBottomColor: getColor('borderLight', isDark),
        }
      ]}
      onPress={() => {
        // This will be handled by the Controller
        closeModal();
      }}
    >
      <Text style={[
        styles.optionText,
        { color: getColor('text', isDark) }
      ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View>
      {label && (
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: getColor('text', isDark),
          marginBottom: 8,
        }}>
          {label}
        </Text>
      )}
      
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <>
            <TouchableOpacity
              onPress={openModal}
              disabled={disabled}
              style={{
                backgroundColor: getColor('surface', isDark),
                borderWidth: 1,
                borderColor: error ? getColor('error', isDark) : getColor('border', isDark),
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                opacity: disabled ? 0.6 : 1,
                height: 56, // Consistent height
              }}
            >
              <Text style={{
                fontSize: 16,
                color: value ? getColor('text', isDark) : getColor('textMuted', isDark),
                flex: 1,
              }}>
                {value ? options.find(option => option.id === value)?.name || placeholder : placeholder}
              </Text>
              <Ionicons
                name="chevron-down"
                size={20}
                color={getColor('textSecondary', isDark)}
              />
            </TouchableOpacity>

            <Modal
              visible={isModalVisible}
              animationType="slide"
              presentationStyle="pageSheet"
              onRequestClose={closeModal}
            >
              <View style={[
                styles.modalContainer,
                { backgroundColor: getColor('background', isDark) }
              ]}>
                {/* Header */}
                <View style={[
                  styles.modalHeader,
                  { borderBottomColor: getColor('border', isDark) }
                ]}>
                  <View style={styles.headerContent}>
                    <Text style={[
                      styles.modalTitle,
                      { color: getColor('text', isDark) }
                    ]}>
                      Seleccionar {label.toLowerCase() || 'opción'}
                    </Text>
                    <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                      <Ionicons
                        name="close"
                        size={24}
                        color={getColor('text', isDark)}
                      />
                    </TouchableOpacity>
                  </View>
                  
                  {/* Search Input */}
                  <View style={[
                    styles.searchContainer,
                    { backgroundColor: getColor('surface', isDark) }
                  ]}>
                    <Ionicons
                      name="search"
                      size={20}
                      color={getColor('textSecondary', isDark)}
                      style={styles.searchIcon}
                    />
                    <TextInput
                      ref={searchInputRef}
                      value={searchText}
                      onChangeText={setSearchText}
                      placeholder={`Buscar ${label.toLowerCase() || 'opción'}...`}
                      placeholderTextColor={getColor('textMuted', isDark)}
                      style={[
                        styles.searchInput,
                        { color: getColor('text', isDark) }
                      ]}
                    />
                    {searchText.length > 0 && (
                      <TouchableOpacity
                        onPress={() => setSearchText('')}
                        style={styles.clearButton}
                      >
                        <Ionicons
                          name="close-circle"
                          size={20}
                          color={getColor('textSecondary', isDark)}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                {/* Options List */}
                <FlatList
                  data={filteredOptions}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.optionItem,
                        {
                          backgroundColor: getColor('surface', isDark),
                          borderBottomColor: getColor('borderLight', isDark),
                        }
                      ]}
                      onPress={() => {
                        onChange(item.id);
                        closeModal();
                      }}
                    >
                      <Text style={[
                        styles.optionText,
                        { color: getColor('text', isDark) }
                      ]}>
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item) => item.id}
                  style={styles.optionsList}
                  showsVerticalScrollIndicator={false}
                />

                {/* Empty State */}
                {filteredOptions.length === 0 && (
                  <View style={styles.emptyState}>
                    <Ionicons
                      name="search-outline"
                      size={48}
                      color={getColor('textMuted', isDark)}
                    />
                    <Text style={[
                      styles.emptyStateText,
                      { color: getColor('textMuted', isDark) }
                    ]}>
                      No se encontraron resultados
                    </Text>
                  </View>
                )}
              </View>
            </Modal>
          </>
        )}
      />
      
      {error && (
        <Text style={{
          fontSize: 14,
          color: getColor('error', isDark),
          marginTop: 4,
        }}>
          {error.message}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    borderBottomWidth: 1,
    paddingTop: 60, // Safe area for iOS
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    padding: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
  },
  clearButton: {
    padding: 4,
  },
  optionsList: {
    flex: 1,
  },
  optionItem: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  optionText: {
    fontSize: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    marginTop: 16,
  },
});
