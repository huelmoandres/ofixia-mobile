import { create } from 'zustand';
import { NavigationState, NavigationActions } from '@/types/navigation';

interface NavigationStore extends NavigationState, NavigationActions {
  selectedProviderId: string | null;
  setSelectedProviderId: (providerId: string | null) => void;
  isServiceRequestsOpen: boolean;
  setServiceRequestsOpen: (open: boolean) => void;
}

export const useNavigationStore = create<NavigationStore>((set, get) => ({
  activeTab: 'home',
  previousTab: undefined,
  selectedProviderId: null,
  isServiceRequestsOpen: false,

  setActiveTab: (tabKey: string): void => {
    const currentTab = get().activeTab;
    set({
      previousTab: currentTab,
      activeTab: tabKey,
    });
  },

  navigateToTab: (tabKey: string): void => {
    const currentTab = get().activeTab;
    if (currentTab !== tabKey) {
      set({
        previousTab: currentTab,
        activeTab: tabKey,
        selectedProviderId: null,
      });
    }
  },

  goBack: (): void => {
    const { previousTab } = get();
    if (previousTab) {
      set({
        activeTab: previousTab,
        previousTab: undefined,
      });
    }
  },

  setSelectedProviderId: (providerId: string | null): void => {
    set({ selectedProviderId: providerId });
  },

  setServiceRequestsOpen: (open: boolean): void => {
    set({ isServiceRequestsOpen: open });
  },
}));
