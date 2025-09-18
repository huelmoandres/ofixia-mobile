// Location filters component for search
// This file can be imported using: import { LocationFilters } from '@/components/search/LocationFilters';

import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { useCountries, useProvinces, useCities } from '@/hooks/location/useLocation';
import { Country, Province, City } from '@/types/location';

interface LocationFiltersProps {
  selectedCountry?: string;
  selectedProvince?: string;
  selectedCity?: string;
  onCountryChange: (countryId: string) => void;
  onProvinceChange: (provinceId: string) => void;
  onCityChange: (cityId: string) => void;
  onClearFilters: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export const LocationFilters: React.FC<LocationFiltersProps> = ({
  selectedCountry,
  selectedProvince,
  selectedCity,
  onCountryChange,
  onProvinceChange,
  onCityChange,
  onClearFilters,
  size = 'md'
}) => {
  const { isDark } = useTheme();
  const [showCountries, setShowCountries] = useState(false);
  const [showProvinces, setShowProvinces] = useState(false);
  const [showCities, setShowCities] = useState(false);

  // Fetch location data
  const { data: countries = [], isLoading: countriesLoading } = useCountries();
  const { data: provinces = [], isLoading: provincesLoading } = useProvinces(selectedCountry || '');
  const { data: cities = [], isLoading: citiesLoading } = useCities(selectedProvince || '');

  const handleCountrySelect = useCallback((country: Country) => {
    onCountryChange(country.id);
    onProvinceChange(''); // Reset province when country changes
    onCityChange(''); // Reset city when country changes
    setShowCountries(false);
    setShowProvinces(false);
    setShowCities(false);
  }, [onCountryChange, onProvinceChange, onCityChange]);

  const handleProvinceSelect = useCallback((province: Province) => {
    onProvinceChange(province.id);
    onCityChange(''); // Reset city when province changes
    setShowProvinces(false);
    setShowCities(false);
  }, [onProvinceChange, onCityChange]);

  const handleCitySelect = useCallback((city: City) => {
    onCityChange(city.id);
    setShowCities(false);
  }, [onCityChange]);

  const getSelectedCountryName = (): string => {
    if (!selectedCountry) return 'Seleccionar país';
    const country = countries.find(c => c.id === selectedCountry);
    return country?.name || 'Seleccionar país';
  };

  const getSelectedProvinceName = (): string => {
    if (!selectedProvince) return 'Seleccionar provincia';
    const province = provinces.find(p => p.id === selectedProvince);
    return province?.name || 'Seleccionar provincia';
  };

  const getSelectedCityName = (): string => {
    if (!selectedCity) return 'Seleccionar ciudad';
    const city = cities.find(c => c.id === selectedCity);
    return city?.name || 'Seleccionar ciudad';
  };

  const hasActiveFilters = selectedCountry || selectedProvince || selectedCity;

  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
      {/* Location Filters Header */}
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: 12 
      }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: getColor('text', isDark),
        }}>
          Ubicación
        </Text>
        {hasActiveFilters && (
          <TouchableOpacity onPress={onClearFilters}>
            <Text style={{
              fontSize: 14,
              color: getColor('primary', isDark),
            }}>
              Limpiar
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Country Selector */}
      <View style={{ marginBottom: 8 }}>
        <TouchableOpacity
          onPress={() => setShowCountries(!showCountries)}
          style={{
            backgroundColor: getColor('surface', isDark),
            borderWidth: 1,
            borderColor: getColor('border', isDark),
            borderRadius: 8,
            padding: 12,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <Ionicons 
              name="globe" 
              size={16} 
              color={getColor('textMuted', isDark)} 
              style={{ marginRight: 8 }}
            />
            <Text style={{
              fontSize: 14,
              color: selectedCountry ? getColor('text', isDark) : getColor('textMuted', isDark),
              flex: 1,
            }}>
              {getSelectedCountryName()}
            </Text>
          </View>
          <Ionicons 
            name={showCountries ? "chevron-up" : "chevron-down"} 
            size={16} 
            color={getColor('textMuted', isDark)} 
          />
        </TouchableOpacity>

        {showCountries && (
          <View style={{
            backgroundColor: getColor('surface', isDark),
            borderWidth: 1,
            borderColor: getColor('border', isDark),
            borderRadius: 8,
            marginTop: 4,
            maxHeight: 200,
          }}>
            <ScrollView>
              {countriesLoading ? (
                <Text style={{
                  padding: 12,
                  fontSize: 14,
                  color: getColor('textMuted', isDark),
                  textAlign: 'center',
                }}>
                  Cargando países...
                </Text>
              ) : (
                countries.map((country) => (
                  <TouchableOpacity
                    key={country.id}
                    onPress={() => handleCountrySelect(country)}
                    style={{
                      padding: 12,
                      borderBottomWidth: 1,
                      borderBottomColor: getColor('borderLight', isDark),
                    }}
                  >
                    <Text style={{
                      fontSize: 14,
                      color: getColor('text', isDark),
                    }}>
                      {country.name}
                    </Text>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>
          </View>
        )}
      </View>

      {/* Province Selector */}
      {selectedCountry && (
        <View style={{ marginBottom: 8 }}>
          <TouchableOpacity
            onPress={() => setShowProvinces(!showProvinces)}
            style={{
              backgroundColor: getColor('surface', isDark),
              borderWidth: 1,
              borderColor: getColor('border', isDark),
              borderRadius: 8,
              padding: 12,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <Ionicons 
                name="map" 
                size={16} 
                color={getColor('textMuted', isDark)} 
                style={{ marginRight: 8 }}
              />
              <Text style={{
                fontSize: 14,
                color: selectedProvince ? getColor('text', isDark) : getColor('textMuted', isDark),
                flex: 1,
              }}>
                {getSelectedProvinceName()}
              </Text>
            </View>
            <Ionicons 
              name={showProvinces ? "chevron-up" : "chevron-down"} 
              size={16} 
              color={getColor('textMuted', isDark)} 
            />
          </TouchableOpacity>

          {showProvinces && (
            <View style={{
              backgroundColor: getColor('surface', isDark),
              borderWidth: 1,
              borderColor: getColor('border', isDark),
              borderRadius: 8,
              marginTop: 4,
              maxHeight: 200,
            }}>
              <ScrollView>
                {provincesLoading ? (
                  <Text style={{
                    padding: 12,
                    fontSize: 14,
                    color: getColor('textMuted', isDark),
                    textAlign: 'center',
                  }}>
                    Cargando provincias...
                  </Text>
                ) : (
                  provinces.map((province) => (
                    <TouchableOpacity
                      key={province.id}
                      onPress={() => handleProvinceSelect(province)}
                      style={{
                        padding: 12,
                        borderBottomWidth: 1,
                        borderBottomColor: getColor('borderLight', isDark),
                      }}
                    >
                      <Text style={{
                        fontSize: 14,
                        color: getColor('text', isDark),
                      }}>
                        {province.name}
                      </Text>
                    </TouchableOpacity>
                  ))
                )}
              </ScrollView>
            </View>
          )}
        </View>
      )}

      {/* City Selector */}
      {selectedProvince && (
        <View style={{ marginBottom: 8 }}>
          <TouchableOpacity
            onPress={() => setShowCities(!showCities)}
            style={{
              backgroundColor: getColor('surface', isDark),
              borderWidth: 1,
              borderColor: getColor('border', isDark),
              borderRadius: 8,
              padding: 12,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <Ionicons 
                name="location" 
                size={16} 
                color={getColor('textMuted', isDark)} 
                style={{ marginRight: 8 }}
              />
              <Text style={{
                fontSize: 14,
                color: selectedCity ? getColor('text', isDark) : getColor('textMuted', isDark),
                flex: 1,
              }}>
                {getSelectedCityName()}
              </Text>
            </View>
            <Ionicons 
              name={showCities ? "chevron-up" : "chevron-down"} 
              size={16} 
              color={getColor('textMuted', isDark)} 
            />
          </TouchableOpacity>

          {showCities && (
            <View style={{
              backgroundColor: getColor('surface', isDark),
              borderWidth: 1,
              borderColor: getColor('border', isDark),
              borderRadius: 8,
              marginTop: 4,
              maxHeight: 200,
            }}>
              <ScrollView>
                {citiesLoading ? (
                  <Text style={{
                    padding: 12,
                    fontSize: 14,
                    color: getColor('textMuted', isDark),
                    textAlign: 'center',
                  }}>
                    Cargando ciudades...
                  </Text>
                ) : (
                  cities.map((city) => (
                    <TouchableOpacity
                      key={city.id}
                      onPress={() => handleCitySelect(city)}
                      style={{
                        padding: 12,
                        borderBottomWidth: 1,
                        borderBottomColor: getColor('borderLight', isDark),
                      }}
                    >
                      <Text style={{
                        fontSize: 14,
                        color: getColor('text', isDark),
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
      )}
    </View>
  );
};
