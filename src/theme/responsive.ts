/**
 * Responsive helpers.
 *
 * The approved Figma frame is 390 × 844. Nothing here reinterprets the design:
 * it only adapts the *rhythm* of a screen to the device it is on. Type scale,
 * colours, radii, control heights and component proportions stay fixed — only
 * non-essential vertical gaps and purely decorative hero artwork respond to
 * height, and horizontal gutters keep the reference margin ratio.
 */
import { useWindowDimensions } from 'react-native';
import { layout, spacing } from './tokens';

/** The Figma reference frame every screen is measured against. */
export const REFERENCE = { width: 390, height: 844 } as const;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Horizontal gutter for a given frame width.
 *
 * Keeps the reference 20 / 390 ≈ 5.1 % margin, floored at 16 so text never
 * crowds the bezel on a 320 px device and capped at 22 so a 430 px device does
 * not drift away from the approved composition.
 */
export function gutterFor(frameWidth: number) {
  return Math.round(clamp((frameWidth * spacing.xl) / REFERENCE.width, 16, 22));
}

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  /** Content is capped at the phone canvas width even on a wide browser. */
  const frameW = Math.min(width, layout.maxWidth);

  /**
   * 1 at the reference height, tapering towards the shortest device in the test
   * matrix (568 px). Used only to trim slack, never to shrink type or controls.
   */
  const k = clamp((height - 520) / (REFERENCE.height - 520), 0, 1);

  return {
    width,
    height,
    frameW,
    /** Responsive left/right page margin. */
    gutter: gutterFor(frameW),
    /** True on devices short enough to need a tighter vertical rhythm. */
    compact: height < 700,
    /** Very short devices (320×568, 360×640) where every pixel counts. */
    veryCompact: height < 620,
    /**
     * Scale a non-essential vertical gap. Returns the design value at 844 px and
     * about 62 % of it at 568 px.
     */
    v: (base: number) => Math.round(base * (0.62 + 0.38 * k)),
    /**
     * Scale a decorative hero illustration. Bottoms out at 68 % so the artwork
     * stays recognisable rather than becoming a token.
     */
    hero: (base: number) => Math.round(base * (0.68 + 0.32 * k)),
  };
}
