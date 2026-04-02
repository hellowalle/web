import { describe, it, expect } from "vitest";
import { clamp, gridToPixel } from "../../src/utils/math";

describe("clamp", () => {
  it("returns value when within range", () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it("clamps to min", () => {
    expect(clamp(-3, 0, 10)).toBe(0);
  });

  it("clamps to max", () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });
});

describe("gridToPixel", () => {
  it("converts grid coords to pixel center", () => {
    const result = gridToPixel(2, 3, 16);
    expect(result).toEqual({ x: 40, y: 56 });
  });
});
