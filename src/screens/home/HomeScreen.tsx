// Home screen for Ofixia app
// This file can be imported using: import { HomeScreen } from '@/screens/home/HomeScreen';

import React, { useState, useCallback } from 'react';
import { ScrollView, RefreshControl, FlatList, View, Text, TouchableOpacity } from 'react-native';
import { Header } from '@/components/common/Header';
import { SearchBar } from '@/components/home/SearchBar';
import { FeaturedProviderCard } from '@/components/home/FeaturedProviderCard';
import { AppContainer } from '@/components/common/AppContainer';
import { HomeScreenProps } from '@/types/home';
import { useTheme } from '@/hooks/theme/useTheme';
import { useProviderSearch } from '@/hooks/providers/useProviders';
import { getColor } from '@/utils/colors';
import { useNavigationStore } from '@/store/navigation';
import { useSearchStore } from '@/store/search';

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onProviderPress,
  onSearchPress,
  onCategoryPress
}) => {
  const [refreshing, setRefreshing] = React.useState<boolean>(false);
  const { isDark } = useTheme();
  const { navigateToTab, setSelectedProviderId } = useNavigationStore();
  const { searchTerm, setSearchTerm, setActiveSearch } = useSearchStore();
  
  // Get featured providers from backend (using search with limit)
  const {
    data: featuredProvidersData,
    isLoading,
    refetch,
  } = useProviderSearch({
    search: '',
    sort: 'rating',
    order: 'desc',
    page: 1,
    limit: 10,
  }, {
    enabled: true,
  });

  const featuredProviders = featuredProvidersData?.data || [];

  const handleRefresh = React.useCallback((): void => {
    setRefreshing(true);
    refetch().finally(() => {
      setRefreshing(false);
    });
  }, [refetch]);

  const handleProviderPress = (providerId: string): void => {
    if (onProviderPress) {
      onProviderPress(providerId);
    } else {
      setSelectedProviderId(providerId);
    }
  };

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
  }, [setSearchTerm]);

  const handleSearchSubmit = useCallback(() => {
    // Set active search and navigate to search screen
    setActiveSearch(searchTerm);
    navigateToTab('search');
  }, [navigateToTab, searchTerm, setActiveSearch]);

  const renderFeaturedProvider = ({ item }: { item: any }) => (
    <FeaturedProviderCard
      provider={{
        ...item,
        is_featured: true,
        featured_order: 0,
        rating_display: item.rating_avg,
      }}
      onPress={handleProviderPress}
      size="sm"
    />
  );

  const renderSeparator = () => <View style={{ width: 12 }} />;

  return (
    <AppContainer marginTop={0}>
      {/* Header */}
      <Header size="md" />

      <ScrollView
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={handleRefresh}
            tintColor={getColor('text', isDark)}
          />
        }
      >
        {/* Search Bar */}
        <View style={{ padding: 16 }}>
          <SearchBar
            placeholder="Buscar proveedores, servicios..."
            value={searchTerm}
            onSearch={handleSearch}
            onSubmit={handleSearchSubmit}
            size="md"
          />
        </View>

        {/* Featured Providers Section */}
        <View style={{ paddingHorizontal: 16, gap: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ 
              fontSize: 18, 
              fontWeight: 'bold', 
              color: getColor('text', isDark) 
            }}>
              Proveedores Destacados
            </Text>
            <TouchableOpacity onPress={() => onCategoryPress('featured')}>
              <Text style={{ 
                fontSize: 14, 
                color: getColor('primary', isDark) 
              }}>
                Ver todos
              </Text>
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <View style={{ paddingVertical: 20, alignItems: 'center' }}>
              <Text style={{ 
                fontSize: 14, 
                color: getColor('textSecondary', isDark) 
              }}>
                Cargando proveedores...
              </Text>
            </View>
          ) : (
            <FlatList
              data={featuredProviders}
              renderItem={renderFeaturedProvider}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 16 }}
              ItemSeparatorComponent={renderSeparator}
            />
          )}
        </View>

        {/* Quick Categories */}
        <View style={{ padding: 16, gap: 12 }}>
          <Text style={{ 
            fontSize: 18, 
            fontWeight: 'bold', 
            color: getColor('text', isDark) 
          }}>
            Categorías Populares
          </Text>
          
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {['Plomería', 'Electricidad', 'Carpintería', 'Pintura'].map((category) => (
              <TouchableOpacity
                key={category}
                onPress={() => onCategoryPress(category.toLowerCase())}
                style={{
                  backgroundColor: getColor('surface', isDark),
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  borderWidth: 1,
                  borderColor: getColor('border', isDark),
                }}
              >
                <Text style={{ 
                  fontSize: 14, 
                  color: getColor('textSecondary', isDark) 
                }}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </AppContainer>
  );
};
