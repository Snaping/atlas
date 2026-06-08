import { create } from 'zustand';
import type { ExportFormat } from '../types';

interface StyleState {
  activeFormat: ExportFormat;
  expandedCategories: string[];
  setActiveFormat: (format: ExportFormat) => void;
  toggleCategory: (category: string) => void;
  expandCategory: (category: string) => void;
  collapseCategory: (category: string) => void;
}

export const useStyleStore = create<StyleState>((set) => ({
  activeFormat: 'react',
  expandedCategories: ['colors', 'spacing', 'borders'],

  setActiveFormat: (format) => set({ activeFormat: format }),

  toggleCategory: (category) =>
    set((state) => ({
      expandedCategories: state.expandedCategories.includes(category)
        ? state.expandedCategories.filter((c) => c !== category)
        : [...state.expandedCategories, category],
    })),

  expandCategory: (category) =>
    set((state) => ({
      expandedCategories: state.expandedCategories.includes(category)
        ? state.expandedCategories
        : [...state.expandedCategories, category],
    })),

  collapseCategory: (category) =>
    set((state) => ({
      expandedCategories: state.expandedCategories.filter((c) => c !== category),
    })),
}));
