// Navigation constants for Ofixia app
// This file can be imported using: import { NAVIGATION_TABS } from '@/constants/navigation';

export const NAVIGATION_TABS = {
  HOME: 'home',
  SEARCH: 'search',
  FAVORITES: 'favorites',
  PROFILE: 'profile',
} as const;

export const TAB_CONFIG = [
  {
    key: NAVIGATION_TABS.HOME,
    title: 'Inicio',
    icon: 'home-outline',
    activeIcon: 'home',
    screen: 'HomeScreen',
  },
  {
    key: NAVIGATION_TABS.SEARCH,
    title: 'Buscar',
    icon: 'search-outline',
    activeIcon: 'search',
    screen: 'SearchScreen',
  },
  {
    key: NAVIGATION_TABS.FAVORITES,
    title: 'Favoritos',
    icon: 'heart-outline',
    activeIcon: 'heart',
    screen: 'FavoritesScreen',
  },
  {
    key: NAVIGATION_TABS.PROFILE,
    title: 'Perfil',
    icon: 'person-outline',
    activeIcon: 'person',
    screen: 'ProfileScreen',
  },
];
