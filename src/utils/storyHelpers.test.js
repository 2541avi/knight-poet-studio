import { describe, it, expect } from 'vitest';
import {
  parseSceneNumber,
  getImagePath,
  clampIndex,
  isLastScene,
  sceneVariants,
  illustrationVariants,
  splashVariants,
} from './storyHelpers';

// ── parseSceneNumber ────────────────────────────────────────────────

describe('parseSceneNumber', () => {
  it('parses single-digit scene ids', () => {
    expect(parseSceneNumber('scene_01')).toBe(1);
    expect(parseSceneNumber('scene_09')).toBe(9);
  });

  it('parses double-digit scene ids', () => {
    expect(parseSceneNumber('scene_10')).toBe(10);
    expect(parseSceneNumber('scene_33')).toBe(33);
  });

  it('returns NaN for malformed ids', () => {
    expect(parseSceneNumber('invalid')).toBeNaN();
  });
});

// ── getImagePath ────────────────────────────────────────────────────

describe('getImagePath', () => {
  it.each([
    ['scene_01', '/assets/Scene 1.png'],
    ['scene_15', '/assets/Scene 15.png'],
    ['scene_33', '/assets/Scene 33.png'],
  ])('builds correct path for %s', (input, expected) => {
    expect(getImagePath(input)).toBe(expected);
  });
});

// ── clampIndex ──────────────────────────────────────────────────────

describe('clampIndex', () => {
  it('clamps negative indices to 0', () => {
    expect(clampIndex(-1, 10)).toBe(0);
    expect(clampIndex(-100, 5)).toBe(0);
  });

  it('clamps indices past the end to the last valid index', () => {
    expect(clampIndex(10, 10)).toBe(9);
    expect(clampIndex(100, 5)).toBe(4);
  });

  it('returns the index unchanged when within bounds', () => {
    expect(clampIndex(0, 10)).toBe(0);
    expect(clampIndex(5, 10)).toBe(5);
    expect(clampIndex(9, 10)).toBe(9);
  });

  it('handles a single-element array', () => {
    expect(clampIndex(0, 1)).toBe(0);
    expect(clampIndex(1, 1)).toBe(0);
  });
});

// ── isLastScene ─────────────────────────────────────────────────────

describe('isLastScene', () => {
  it('returns true for the last index', () => {
    expect(isLastScene(9, 10)).toBe(true);
  });

  it('returns true when index exceeds total', () => {
    expect(isLastScene(15, 10)).toBe(true);
  });

  it('returns false for indices before the last', () => {
    expect(isLastScene(0, 10)).toBe(false);
    expect(isLastScene(8, 10)).toBe(false);
  });
});

// ── Animation variants ──────────────────────────────────────────────

describe('animation variants', () => {
  it('sceneVariants has enter, center, exit states', () => {
    expect(sceneVariants).toHaveProperty('enter');
    expect(sceneVariants).toHaveProperty('center');
    expect(sceneVariants).toHaveProperty('exit');
    expect(sceneVariants.enter.opacity).toBe(0);
    expect(sceneVariants.center.opacity).toBe(1);
  });

  it('illustrationVariants includes blur filter', () => {
    expect(illustrationVariants.enter.filter).toBe('blur(8px)');
    expect(illustrationVariants.center.filter).toBe('blur(0px)');
  });

  it('splashVariants includes scale', () => {
    expect(splashVariants.enter.scale).toBe(0.95);
    expect(splashVariants.center.scale).toBe(1);
    expect(splashVariants.exit.scale).toBe(0.9);
  });
});
