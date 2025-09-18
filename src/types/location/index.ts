// Location types for Ofixia app
// This file can be imported using: import { Country, Province, City } from '@/types/location';

/**
 * Country entity
 */
export interface Country {
  id: string;
  name: string;
  code: string;
  created_at: string;
  updated_at: string;
}

/**
 * Province/State entity
 */
export interface Province {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

/**
 * City entity
 */
export interface City {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

/**
 * Location filters for search
 */
export interface LocationFilters {
  countryId?: string;
  provinceId?: string;
  cityId?: string;
  search?: string;
}

/**
 * Location search response
 */
export interface LocationSearchResponse {
  countries?: Country[];
  provinces?: Province[];
  cities?: City[];
}
