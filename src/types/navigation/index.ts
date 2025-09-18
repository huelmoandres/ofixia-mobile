// Navigation types for Ofixia app
// This file can be imported using: import { TabItem, BottomTabNavigationProps } from '@/types/navigation';

export interface TabItem {
  key: string;
  title: string;
  icon: string;
  activeIcon?: string;
  screen: string;
}

export interface BottomTabNavigationProps {
  activeTab: string;
  onTabPress: (tabKey: string) => void;
}

export interface NavigationState {
  activeTab: string;
  previousTab?: string;
}

export interface NavigationActions {
  setActiveTab: (tabKey: string) => void;
  navigateToTab: (tabKey: string) => void;
  goBack: () => void;
}
