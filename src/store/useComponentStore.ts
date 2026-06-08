import { create } from 'zustand';
import type { ComponentMeta } from '../types';

interface ComponentState {
  components: ComponentMeta[];
  selectedComponentId: string | null;
  isLoading: boolean;
  error: string | null;
  setComponents: (components: ComponentMeta[]) => void;
  addComponent: (component: ComponentMeta) => void;
  removeComponent: (id: string) => void;
  selectComponent: (id: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  getComponentById: (id: string) => ComponentMeta | undefined;
}

export const useComponentStore = create<ComponentState>((set, get) => ({
  components: [],
  selectedComponentId: null,
  isLoading: false,
  error: null,

  setComponents: (components) => set({ components }),
  addComponent: (component) =>
    set((state) => ({ components: [...state.components, component] })),
  removeComponent: (id) =>
    set((state) => ({
      components: state.components.filter((c) => c.id !== id),
      selectedComponentId: state.selectedComponentId === id ? null : state.selectedComponentId,
    })),
  selectComponent: (id) => set({ selectedComponentId: id }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  getComponentById: (id) => get().components.find((c) => c.id === id),
}));
