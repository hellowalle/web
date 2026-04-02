/**
 * Clamp a value between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Convert grid coordinates to pixel position (center of tile).
 */
export function gridToPixel(
  gridX: number,
  gridY: number,
  tileSize: number,
): { x: number; y: number } {
  return {
    x: gridX * tileSize + tileSize / 2,
    y: gridY * tileSize + tileSize / 2,
  };
}
