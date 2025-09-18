// Search store for Ofixia app
// This file can be imported using: import { useSearchStore } from '@/store/search';

import { create } from 'zustand';

interface SearchState {
  searchTerm: string;
  activeSearch: string;
}

interface SearchActions {
  setSearchTerm: (term: string) => void;
  setActiveSearch: (term: string) => void;
  clearSearch: () => void;
}

interface SearchStore extends SearchState, SearchActions {}

export const useSearchStore = create<SearchStore>((set) => ({
  // State
  searchTerm: '',
  activeSearch: '',

  // Actions
  setSearchTerm: (term: string): void => {
    set({ searchTerm: term });
  },

  setActiveSearch: (term: string): void => {
    set({ activeSearch: term });
  },

  clearSearch: (): void => {
    set({ searchTerm: '', activeSearch: '' });
  },
}));
