import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { View } from 'react-native';
import { AppContainer } from '@/components/common/AppContainer';
import { Header } from '@/components/common/Header';
import { SearchBar } from '@/components/home/SearchBar';
import { SearchFilters } from '@/components/search/SearchFilters';
import { ProviderSearchResults } from '@/components/search/ProviderSearchResults';
import { useProviderSearch } from '@/hooks/providers/useProviders';
import { ProviderSearchFilters } from '@/types/providers';
import { useSearchStore } from '@/store/search';
import { useNavigationStore } from '@/store/navigation';

export const SearchScreen: React.FC = () => {
  const { searchTerm, activeSearch, setSearchTerm, setActiveSearch, clearSearch } = useSearchStore();
  const { setSelectedProviderId } = useNavigationStore();
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const [searchKey, setSearchKey] = useState(0);
  const [isDebouncing, setIsDebouncing] = useState(false);
  
  const [filters, setFilters] = useState<ProviderSearchFilters>({
    search: activeSearch,
    sort: 'rating',
    order: 'desc',
    page: 1,
    limit: 20,
  });

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const searchFilters = useMemo(() => {
    return {
      ...filters,
      search: activeSearch,
      page: filters.page,
    };
  }, [filters, activeSearch]);

  const {
    data: searchData,
    isLoading,
    isError,
    error,
    refetch,
  } = useProviderSearch(searchFilters, {
    enabled: !isDebouncing,
  });

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
    
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      setActiveSearch(term);
      setSearchKey(prev => prev + 1);
    }, 500);
  }, [setSearchTerm, setActiveSearch]);

  const handleSearchSubmit = useCallback(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    
    setIsDebouncing(false);
    setActiveSearch(searchTerm);
    setSearchKey(prev => prev + 1);
  }, [searchTerm, setActiveSearch]);

  const handleFilterChange = useCallback((newFilters: ProviderSearchFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      page: 1,
    }));
  }, []);

  const handleClearFilters = useCallback(() => {
    clearSearch();
    setFilters({
      search: '',
      sort: 'rating',
      order: 'desc',
      page: 1,
      limit: 20,
    });
    setSearchKey(prev => prev + 1);
  }, [clearSearch]);

  const handleLoadMore = useCallback(() => {
    if (searchData && (filters.page || 1) < searchData.meta.totalPages) {
      setFilters(prev => ({
        ...prev,
        page: (prev.page || 1) + 1,
      }));
    }
  }, [searchData, filters.page]);

  const handlePageChange = useCallback((page: number) => {
    setFilters(prev => ({
      ...prev,
      page,
    }));
  }, []);

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  const handleProviderPress = useCallback((providerId: string) => {
    setSelectedProviderId(providerId);
  }, [setSelectedProviderId]);

  const handleSearchPress = useCallback(() => {
  }, []);

  return (
    <AppContainer marginTop={0}>
      <Header size="md" />
      
      <View style={{ flex: 1 }}>
        <View style={{ padding: 16 }}>
          <SearchBar
            placeholder="Buscar proveedores, servicios..."
            value={searchTerm}
            onSearch={handleSearch}
            onSubmit={handleSearchSubmit}
            size="md"
          />
        </View>

        <SearchFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          size="sm"
        />

        <View style={{ flex: 1 }}>
          <ProviderSearchResults
            data={searchData?.data || []}
            isLoading={isLoading}
            isError={isError}
            error={error?.message}
            total={searchData?.meta?.total || 0}
            currentPage={searchData?.meta?.page || 1}
            totalPages={searchData?.meta?.totalPages || 0}
            onProviderPress={handleProviderPress}
            onLoadMore={handleLoadMore}
            onRefresh={handleRefresh}
            isRefreshing={false}
            onPageChange={handlePageChange}
            size="sm"
          />
        </View>
      </View>
    </AppContainer>
  );
};
