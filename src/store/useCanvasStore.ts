import { create } from 'zustand';
import type { CanvasInstance, StyleOverride } from '../types';

interface CanvasState {
  instances: CanvasInstance[];
  selectedInstanceId: string | null;
  nextZIndex: number;
  addInstance: (componentId: string, position: { x: number; y: number }) => string;
  removeInstance: (id: string) => void;
  updateInstancePosition: (id: string, position: { x: number; y: number }) => void;
  updateInstanceSize: (id: string, size: { width: number; height: number }) => void;
  updateStyleOverride: (id: string, propertyName: string, value: string | number) => void;
  updatePropOverride: (id: string, propName: string, value: unknown) => void;
  resetStyleOverrides: (id: string) => void;
  selectInstance: (id: string | null) => void;
  bringToFront: (id: string) => void;
  clearCanvas: () => void;
  getSelectedInstance: () => CanvasInstance | undefined;
}

let instanceCounter = 0;

const generateInstanceId = () => {
  instanceCounter += 1;
  return `instance-${Date.now()}-${instanceCounter}`;
};

export const useCanvasStore = create<CanvasState>((set, get) => ({
  instances: [],
  selectedInstanceId: null,
  nextZIndex: 1,

  addInstance: (componentId, position) => {
    const id = generateInstanceId();
    const zIndex = get().nextZIndex;
    set((state) => ({
      instances: [
        ...state.instances,
        {
          id,
          componentId,
          position,
          size: { width: 280, height: 120 },
          styleOverrides: {},
          propOverrides: {},
          zIndex,
        },
      ],
      nextZIndex: zIndex + 1,
      selectedInstanceId: id,
    }));
    return id;
  },

  removeInstance: (id) =>
    set((state) => ({
      instances: state.instances.filter((i) => i.id !== id),
      selectedInstanceId: state.selectedInstanceId === id ? null : state.selectedInstanceId,
    })),

  updateInstancePosition: (id, position) =>
    set((state) => ({
      instances: state.instances.map((i) =>
        i.id === id ? { ...i, position } : i
      ),
    })),

  updateInstanceSize: (id, size) =>
    set((state) => ({
      instances: state.instances.map((i) =>
        i.id === id ? { ...i, size } : i
      ),
    })),

  updateStyleOverride: (id, propertyName, value) =>
    set((state) => ({
      instances: state.instances.map((i) =>
        i.id === id
          ? {
              ...i,
              styleOverrides: { ...i.styleOverrides, [propertyName]: value },
            }
          : i
      ),
    })),

  updatePropOverride: (id, propName, value) =>
    set((state) => ({
      instances: state.instances.map((i) =>
        i.id === id
          ? {
              ...i,
              propOverrides: { ...i.propOverrides, [propName]: value },
            }
          : i
      ),
    })),

  resetStyleOverrides: (id) =>
    set((state) => ({
      instances: state.instances.map((i) =>
        i.id === id ? { ...i, styleOverrides: {} as StyleOverride } : i
      ),
    })),

  selectInstance: (id) => set({ selectedInstanceId: id }),

  bringToFront: (id) => {
    const zIndex = get().nextZIndex;
    set((state) => ({
      instances: state.instances.map((i) =>
        i.id === id ? { ...i, zIndex } : i
      ),
      nextZIndex: zIndex + 1,
    }));
  },

  clearCanvas: () => set({ instances: [], selectedInstanceId: null }),

  getSelectedInstance: () =>
    get().instances.find((i) => i.id === get().selectedInstanceId),
}));
