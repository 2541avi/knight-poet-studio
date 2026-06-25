import { describe, it, expect } from 'vitest';
import { colors, fonts, easeSmooth, fadeUpProps, iconStyle } from './theme';

describe('theme constants', () => {
  it('exports expected color tokens', () => {
    expect(colors.text).toBe('#262626');
    expect(colors.textMuted).toBe('#737373');
    expect(colors.background).toBe('#FDFDFD');
    expect(colors.border).toBe('#d4d4d8');
  });

  it('exports expected font tokens', () => {
    expect(fonts.serif).toBe('Georgia, serif');
    expect(fonts.sans).toBe('Inter, sans-serif');
  });

  it('exports the shared easing curve', () => {
    expect(easeSmooth).toEqual([0.22, 1, 0.36, 1]);
  });
});

describe('fadeUpProps', () => {
  it('returns default motion props', () => {
    const props = fadeUpProps();
    expect(props.initial).toEqual({ opacity: 0, y: 20 });
    expect(props.animate).toEqual({ opacity: 1, y: 0 });
    expect(props.transition).toEqual({ duration: 0.8, delay: 0, ease: easeSmooth });
  });

  it('accepts custom duration, delay, and y offset', () => {
    const props = fadeUpProps(1.2, 0.5, 40);
    expect(props.initial.y).toBe(40);
    expect(props.transition.duration).toBe(1.2);
    expect(props.transition.delay).toBe(0.5);
  });
});

describe('iconStyle', () => {
  it('has the expected shared icon properties', () => {
    expect(iconStyle.width).toBe('24px');
    expect(iconStyle.height).toBe('24px');
    expect(iconStyle.strokeWidth).toBe(1.5);
    expect(iconStyle.opacity).toBe(0.65);
    expect(iconStyle.color).toBe(colors.text);
  });
});
