import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { Button } from '@/components/common/Button';
import { Category } from '@/types/services';

interface CategorySelectorProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  isLoading?: boolean;
  error?: string;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
  isLoading = false,
  error,
}) => {
  const { isDark } = useTheme();

  if (isLoading) {
    return (
      <View style={{ marginBottom: 20 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: getColor('text', isDark),
          marginBottom: 12,
        }}>
          Categoría *
        </Text>
        <View style={{ alignItems: 'center', padding: 20 }}>
          <ActivityIndicator color={getColor('primary', isDark)} size="small" />
          <Text style={{
            fontSize: 14,
            color: getColor('textSecondary', isDark),
            marginTop: 8,
          }}>
            Cargando categorías...
          </Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ marginBottom: 20 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: getColor('text', isDark),
          marginBottom: 12,
        }}>
          Categoría *
        </Text>
        <View style={{
          backgroundColor: getColor('error', isDark),
          borderRadius: 12,
          padding: 16,
          alignItems: 'center',
        }}>
          <Ionicons name="alert-circle" size={20} color="white" />
          <Text style={{
            fontSize: 14,
            color: 'white',
            marginTop: 8,
            textAlign: 'center',
          }}>
            {error}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: getColor('text', isDark),
        marginBottom: 12,
      }}>
        Categoría *
      </Text>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 4 }}
      >
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {categories.map((category: Category) => (
            <Button
              key={category.id}
              size="sm"
              variant={selectedCategoryId === category.id ? 'primary' : 'outline'}
              onPress={() => onSelectCategory(category.id)}
              style={{
                minWidth: 120,
                height: 40,
              }}
            >
              <Text style={{
                color: selectedCategoryId === category.id ? 'white' : getColor('primary', isDark),
                fontWeight: '600',
              }}>
                {category.name}
              </Text>
            </Button>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
