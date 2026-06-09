export interface DragData {
  type: 'component';
  componentId: string;
  componentName: string;
}

export const setDragData = (
  e: React.DragEvent,
  data: DragData
): void => {
  e.dataTransfer.setData('application/json', JSON.stringify(data));
  e.dataTransfer.effectAllowed = 'copy';
};

export const getDragData = (e: React.DragEvent): DragData | null => {
  try {
    const data = e.dataTransfer.getData('application/json');
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const getDropPosition = (
  e: React.DragEvent,
  containerRect: DOMRect,
  container?: HTMLElement
): { x: number; y: number } => {
  const scrollLeft = container?.scrollLeft ?? 0;
  const scrollTop = container?.scrollTop ?? 0;
  return {
    x: e.clientX - containerRect.left + scrollLeft,
    y: e.clientY - containerRect.top + scrollTop,
  };
};

export const snapToGrid = (
  value: number,
  gridSize: number = 20
): number => {
  return Math.round(value / gridSize) * gridSize;
};

export const snapPositionToGrid = (
  position: { x: number; y: number },
  gridSize: number = 20
): { x: number; y: number } => ({
  x: snapToGrid(position.x, gridSize),
  y: snapToGrid(position.y, gridSize),
});
