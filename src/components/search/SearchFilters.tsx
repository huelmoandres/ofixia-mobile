// Search filters component for Ofixia app
// This file can be imported using: import { SearchFilters } from '@/components/search/SearchFilters';

import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { ProviderSearchFilters } from '@/types/providers';
import { useCountries, useProvinces, useCities } from '@/hooks/location/useLocation';
import { Country, Province, City } from '@/types/location';

interface SearchFiltersProps {
  filters: ProviderSearchFilters;
  onFilterChange: (filters: ProviderSearchFilters) => void;
  onClearFilters: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  onFilterChange,
  onClearFilters,
  size = 'sm'
}) => {
  const { isDark } = useTheme();
  const [isCollapsed, setIsCollapsed] = useState(true); // Start collapsed
  const [showCountries, setShowCountries] = useState(false);
  const [showProvinces, setShowProvinces] = useState(false);
  const [showCities, setShowCities] = useState(false);

  // Fetch location data
  const { data: countries = [], isLoading: countriesLoading } = useCountries();
  const { data: provinces = [], isLoading: provincesLoading } = useProvinces(filters.country_id || '');
  const { data: cities = [], isLoading: citiesLoading } = useCities(filters.province_id || '');

  const handleSortChange = (sort: 'rating' | 'created_at' | 'name'): void => {
    onFilterChange({ ...filters, sort });
  };

  const handleOrderChange = (): void => {
    const newOrder = filters.order === 'asc' ? 'desc' : 'asc';
    onFilterChange({ ...filters, order: newOrder });
  };

  // Location filter handlers
  const handleCountrySelect = useCallback((country: Country) => {
    onFilterChange({
      ...filters,
      country_id: country.id,
      province_id: '', // Reset province when country changes
      city_id: '', // Reset city when country changes
    });
    setShowCountries(false);
    setShowProvinces(false);
    setShowCities(false);
  }, [filters, onFilterChange]);

  const handleProvinceSelect = useCallback((province: Province) => {
    onFilterChange({
      ...filters,
      province_id: province.id,
      city_id: '', // Reset city when province changes
    });
    setShowProvinces(false);
    setShowCities(false);
  }, [filters, onFilterChange]);

  const handleCitySelect = useCallback((city: City) => {
    onFilterChange({
      ...filters,
      city_id: city.id,
    });
    setShowCities(false);
  }, [filters, onFilterChange]);

  const hasActiveFilters = (): boolean => {
    return !!(
      filters.category ||
      filters.service ||
      filters.country_id ||
      filters.province_id ||
      filters.city_id ||
      filters.sort !== 'rating' ||
      filters.order !== 'desc'
    );
  };

  const getActiveFiltersCount = (): number => {
    let count = 0;
    if (filters.category) count++;
    if (filters.service) count++;
    if (filters.country_id) count++;
    if (filters.province_id) count++;
    if (filters.city_id) count++;
    if (filters.sort !== 'rating') count++;
    if (filters.order !== 'desc') count++;
    return count;
  };

  const getSortLabel = (): string => {
    switch (filters.sort) {
      case 'rating':
        return 'Calificación';
      case 'created_at':
        return 'Fecha';
      case 'name':
        return 'Nombre';
      default:
        return 'Calificación';
    }
  };

  const getOrderLabel = (): string => {
    return filters.order === 'desc' ? 'Descendente' : 'Ascendente';
  };

  const getOrderIcon = (): 'arrow-down' | 'arrow-up' => {
    return filters.order === 'desc' ? 'arrow-down' : 'arrow-up';
  };

  // Helper functions for location names
  const getSelectedCountryName = (): string => {
    if (!filters.country_id) return 'País';
    const country = countries.find(c => c.id === filters.country_id);
    return country?.name || 'País';
  };

  const getSelectedProvinceName = (): string => {
    if (!filters.province_id) return 'Provincia';
    const province = provinces.find(p => p.id === filters.province_id);
    return province?.name || 'Provincia';
  };

  const getSelectedCityName = (): string => {
    if (!filters.city_id) return 'Ciudad';
    const city = cities.find(c => c.id === filters.city_id);
    return city?.name || 'Ciudad';
  };

  return (
    <View style={{
      backgroundColor: getColor('surface', isDark),
      borderBottomWidth: 1,
      borderBottomColor: getColor('border', isDark),
    }}>
      {/* Compact Header - Always Visible */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
      }}>
        {/* Active Filters Summary */}
        <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons
            name="filter"
            size={16}
            color={getColor('textSecondary', isDark)}
          />
          <Text style={{
            fontSize: 14,
            color: getColor('text', isDark),
            fontWeight: '500',
          }}>
            Filtros
          </Text>
          {hasActiveFilters() && (
            <View style={{
              backgroundColor: getColor('primary', isDark),
              borderRadius: 10,
              minWidth: 20,
              height: 20,
              justifyContent: 'center',
              alignItems: 'center',
              paddingHorizontal: 6,
            }}>
              <Text style={{
                fontSize: 10,
                fontWeight: 'bold',
                color: 'white',
              }}>
                {getActiveFiltersCount()}
              </Text>
            </View>
          )}
        </View>

        {/* Toggle Button */}
        <TouchableOpacity
          onPress={() => setIsCollapsed(!isCollapsed)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            backgroundColor: getColor('borderLight', isDark),
          }}
        >
          <Text style={{
            fontSize: 12,
            color: getColor('textSecondary', isDark),
            fontWeight: '500',
          }}>
            {isCollapsed ? 'Mostrar' : 'Ocultar'}
          </Text>
          <Ionicons
            name={isCollapsed ? 'chevron-down' : 'chevron-up'}
            size={14}
            color={getColor('textSecondary', isDark)}
          />
        </TouchableOpacity>
      </View>

      {/* Expandable Content */}
      {!isCollapsed && (
        <>
          {/* Sort and Order Filters */}
          <View style={{ 
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: getColor('borderLight', isDark),
          }}>
            {/* Filters Header */}
            <View style={{ paddingHorizontal: 16, marginBottom: 12 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: getColor('text', isDark),
                marginBottom: 8,
              }}>
                Ordenar por
              </Text>
            </View>

            {/* Sort Options Grid */}
            <View style={{ paddingHorizontal: 16 }}>
              <View style={{ 
                flexDirection: 'row', 
                gap: 8, 
                marginBottom: 12,
                flexWrap: 'wrap'
              }}>
                {/* Rating Sort */}
                <TouchableOpacity
                  onPress={() => handleSortChange('rating')}
                  style={{
                    backgroundColor: filters.sort === 'rating' ? getColor('primary', isDark) : getColor('surface', isDark),
                    borderWidth: 1,
                    borderColor: filters.sort === 'rating' ? getColor('primary', isDark) : getColor('border', isDark),
                    paddingHorizontal: 16,
                    paddingVertical: 10,
                    borderRadius: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    minWidth: 100,
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons
                    name="star"
                    size={16}
                    color={filters.sort === 'rating' ? 'white' : getColor('textSecondary', isDark)}
                  />
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '500',
                    color: filters.sort === 'rating' ? 'white' : getColor('text', isDark),
                  }}>
                    Calificación
                  </Text>
                </TouchableOpacity>

                {/* Date Sort */}
                <TouchableOpacity
                  onPress={() => handleSortChange('created_at')}
                  style={{
                    backgroundColor: filters.sort === 'created_at' ? getColor('primary', isDark) : getColor('surface', isDark),
                    borderWidth: 1,
                    borderColor: filters.sort === 'created_at' ? getColor('primary', isDark) : getColor('border', isDark),
                    paddingHorizontal: 16,
                    paddingVertical: 10,
                    borderRadius: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    minWidth: 100,
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons
                    name="time"
                    size={16}
                    color={filters.sort === 'created_at' ? 'white' : getColor('textSecondary', isDark)}
                  />
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '500',
                    color: filters.sort === 'created_at' ? 'white' : getColor('text', isDark),
                  }}>
                    Fecha
                  </Text>
                </TouchableOpacity>

                {/* Name Sort */}
                <TouchableOpacity
                  onPress={() => handleSortChange('name')}
                  style={{
                    backgroundColor: filters.sort === 'name' ? getColor('primary', isDark) : getColor('surface', isDark),
                    borderWidth: 1,
                    borderColor: filters.sort === 'name' ? getColor('primary', isDark) : getColor('border', isDark),
                    paddingHorizontal: 16,
                    paddingVertical: 10,
                    borderRadius: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    minWidth: 100,
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons
                    name="text"
                    size={16}
                    color={filters.sort === 'name' ? 'white' : getColor('textSecondary', isDark)}
                  />
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '500',
                    color: filters.sort === 'name' ? 'white' : getColor('text', isDark),
                  }}>
                    Nombre
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Order and Clear Controls */}
              <View style={{ 
                flexDirection: 'row', 
                gap: 8, 
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                {/* Order Toggle */}
                <TouchableOpacity
                  onPress={handleOrderChange}
                  style={{
                    backgroundColor: getColor('surface', isDark),
                    borderWidth: 1,
                    borderColor: getColor('border', isDark),
                    paddingHorizontal: 16,
                    paddingVertical: 10,
                    borderRadius: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    minWidth: 120,
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons
                    name={getOrderIcon()}
                    size={16}
                    color={getColor('textSecondary', isDark)}
                  />
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '500',
                    color: getColor('text', isDark),
                  }}>
                    {getOrderLabel()}
                  </Text>
                </TouchableOpacity>

                {/* Clear Filters */}
                {hasActiveFilters() && (
                  <TouchableOpacity
                    onPress={onClearFilters}
                    style={{
                      backgroundColor: getColor('error', isDark),
                      paddingHorizontal: 16,
                      paddingVertical: 10,
                      borderRadius: 8,
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                      minWidth: 100,
                      justifyContent: 'center',
                      position: 'relative',
                    }}
                  >
                    <Ionicons
                      name="refresh"
                      size={16}
                      color="white"
                    />
                    <Text style={{
                      fontSize: 14,
                      fontWeight: '500',
                      color: 'white',
                    }}>
                      Limpiar
                    </Text>
                    {/* Active filters badge */}
                    <View style={{
                      position: 'absolute',
                      top: -6,
                      right: -6,
                      backgroundColor: getColor('warning', isDark),
                      borderRadius: 10,
                      minWidth: 20,
                      height: 20,
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderWidth: 2,
                      borderColor: getColor('surface', isDark),
                    }}>
                      <Text style={{
                        fontSize: 10,
                        fontWeight: 'bold',
                        color: 'white',
                      }}>
                        {getActiveFiltersCount()}
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>

          {/* Location Filters */}
          <View style={{ 
            paddingVertical: 12,
            borderTopWidth: 1,
            borderTopColor: getColor('borderLight', isDark),
          }}>
            {/* Location Filters Header */}
            <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: getColor('text', isDark),
                marginBottom: 8,
              }}>
                Filtros de Ubicación
              </Text>
            </View>

            {/* Location Filter Buttons */}
            <View style={{ paddingHorizontal: 16 }}>
              {/* Country Filter */}
              <TouchableOpacity
                onPress={() => setShowCountries(!showCountries)}
                style={{
                  backgroundColor: filters.country_id ? getColor('primary', isDark) : getColor('surface', isDark),
                  borderWidth: 1,
                  borderColor: filters.country_id ? getColor('primary', isDark) : getColor('border', isDark),
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  borderRadius: 8,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Ionicons
                    name="globe"
                    size={16}
                    color={filters.country_id ? 'white' : getColor('textSecondary', isDark)}
                  />
                  <Text style={{
                    fontSize: 14,
                    color: filters.country_id ? 'white' : getColor('text', isDark),
                    fontWeight: '500',
                  }}>
                    {getSelectedCountryName()}
                  </Text>
                </View>
                <Ionicons
                  name={showCountries ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color={filters.country_id ? 'white' : getColor('textSecondary', isDark)}
                />
              </TouchableOpacity>

              {/* Province Filter */}
              {filters.country_id && (
                <TouchableOpacity
                  onPress={() => setShowProvinces(!showProvinces)}
                  style={{
                    backgroundColor: filters.province_id ? getColor('primary', isDark) : getColor('surface', isDark),
                    borderWidth: 1,
                    borderColor: filters.province_id ? getColor('primary', isDark) : getColor('border', isDark),
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    borderRadius: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Ionicons
                      name="map"
                      size={16}
                      color={filters.province_id ? 'white' : getColor('textSecondary', isDark)}
                    />
                    <Text style={{
                      fontSize: 14,
                      color: filters.province_id ? 'white' : getColor('text', isDark),
                      fontWeight: '500',
                    }}>
                      {getSelectedProvinceName()}
                    </Text>
                  </View>
                  <Ionicons
                    name={showProvinces ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color={filters.province_id ? 'white' : getColor('textSecondary', isDark)}
                  />
                </TouchableOpacity>
              )}

              {/* City Filter */}
              {filters.province_id && (
                <TouchableOpacity
                  onPress={() => setShowCities(!showCities)}
                  style={{
                    backgroundColor: filters.city_id ? getColor('primary', isDark) : getColor('surface', isDark),
                    borderWidth: 1,
                    borderColor: filters.city_id ? getColor('primary', isDark) : getColor('border', isDark),
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    borderRadius: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Ionicons
                      name="business"
                      size={16}
                      color={filters.city_id ? 'white' : getColor('textSecondary', isDark)}
                    />
                    <Text style={{
                      fontSize: 14,
                      color: filters.city_id ? 'white' : getColor('text', isDark),
                      fontWeight: '500',
                    }}>
                      {getSelectedCityName()}
                    </Text>
                  </View>
                  <Ionicons
                    name={showCities ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color={filters.city_id ? 'white' : getColor('textSecondary', isDark)}
                  />
                </TouchableOpacity>
              )}
            </View>

            {/* Location Dropdowns */}
            <View style={{ paddingHorizontal: 16 }}>
              {/* Countries Dropdown */}
              {showCountries && (
                <View style={{
                  backgroundColor: getColor('surface', isDark),
                  borderWidth: 1,
                  borderColor: getColor('border', isDark),
                  borderRadius: 8,
                  maxHeight: 200,
                  marginBottom: 8,
                  shadowColor: getColor('shadow', isDark),
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                }}>
                  <ScrollView>
                    {countriesLoading ? (
                      <View style={{ padding: 16, alignItems: 'center' }}>
                        <Text style={{ color: getColor('textSecondary', isDark), fontSize: 14 }}>
                          Cargando países...
                        </Text>
                      </View>
                    ) : (
                      countries.map((country) => (
                        <TouchableOpacity
                          key={country.id}
                          onPress={() => handleCountrySelect(country)}
                          style={{
                            padding: 16,
                            borderBottomWidth: 1,
                            borderBottomColor: getColor('borderLight', isDark),
                          }}
                        >
                          <Text style={{
                            color: getColor('text', isDark),
                            fontSize: 14,
                            fontWeight: '500',
                          }}>
                            {country.name}
                          </Text>
                        </TouchableOpacity>
                      ))
                    )}
                  </ScrollView>
                </View>
              )}

              {/* Provinces Dropdown */}
              {showProvinces && filters.country_id && (
                <View style={{
                  backgroundColor: getColor('surface', isDark),
                  borderWidth: 1,
                  borderColor: getColor('border', isDark),
                  borderRadius: 8,
                  maxHeight: 200,
                  marginBottom: 8,
                  shadowColor: getColor('shadow', isDark),
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                }}>
                  <ScrollView>
                    {provincesLoading ? (
                      <View style={{ padding: 16, alignItems: 'center' }}>
                        <Text style={{ color: getColor('textSecondary', isDark), fontSize: 14 }}>
                          Cargando provincias...
                        </Text>
                      </View>
                    ) : (
                      provinces.map((province) => (
                        <TouchableOpacity
                          key={province.id}
                          onPress={() => handleProvinceSelect(province)}
                          style={{
                            padding: 16,
                            borderBottomWidth: 1,
                            borderBottomColor: getColor('borderLight', isDark),
                          }}
                        >
                          <Text style={{
                            color: getColor('text', isDark),
                            fontSize: 14,
                            fontWeight: '500',
                          }}>
                            {province.name}
                          </Text>
                        </TouchableOpacity>
                      ))
                    )}
                  </ScrollView>
                </View>
              )}

              {/* Cities Dropdown */}
              {showCities && filters.province_id && (
                <View style={{
                  backgroundColor: getColor('surface', isDark),
                  borderWidth: 1,
                  borderColor: getColor('border', isDark),
                  borderRadius: 8,
                  maxHeight: 200,
                  shadowColor: getColor('shadow', isDark),
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                }}>
                  <ScrollView>
                    {citiesLoading ? (
                      <View style={{ padding: 16, alignItems: 'center' }}>
                        <Text style={{ color: getColor('textSecondary', isDark), fontSize: 14 }}>
                          Cargando ciudades...
                        </Text>
                      </View>
                    ) : (
                      cities.map((city) => (
                        <TouchableOpacity
                          key={city.id}
                          onPress={() => handleCitySelect(city)}
                          style={{
                            padding: 16,
                            borderBottomWidth: 1,
                            borderBottomColor: getColor('borderLight', isDark),
                          }}
                        >
                          <Text style={{
                            color: getColor('text', isDark),
                            fontSize: 14,
                            fontWeight: '500',
                          }}>
                            {city.name}
                          </Text>
                        </TouchableOpacity>
                      ))
                    )}
                  </ScrollView>
                </View>
              )}
            </View>
          </View>
        </>
      )}
    </View>
  );
};
