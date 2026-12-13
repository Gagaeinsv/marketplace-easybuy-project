import { describe, it, expect } from 'vitest';
import { formatPriceUah } from './formatPrice';

describe('formatPriceUah', () => {
  it('formats integer numbers in UAH without decimals', () => {
    expect(formatPriceUah(0)).toBe('0 ₴');
    expect(formatPriceUah(1250)).toBe('1250 ₴');
    expect(formatPriceUah(80)).toBe('80 ₴');
  });

  it('formats decimal numbers to 2 decimal places', () => {
    expect(formatPriceUah(199.5)).toBe('199.50 ₴');
    expect(formatPriceUah(149.99)).toBe('149.99 ₴');
  });

  it('parses numeric strings with spaces or commas', () => {
    expect(formatPriceUah('1850')).toBe('1850 ₴');
    expect(formatPriceUah(' 2 450 ')).toBe('2450 ₴');
    expect(formatPriceUah('99,5')).toBe('99.50 ₴');
  });

  it('handles null, undefined, empty strings, and NaN safely as 0 ₴', () => {
    expect(formatPriceUah(null)).toBe('0 ₴');
    expect(formatPriceUah(undefined)).toBe('0 ₴');
    expect(formatPriceUah('')).toBe('0 ₴');
    expect(formatPriceUah('   ')).toBe('0 ₴');
    expect(formatPriceUah(Number.NaN)).toBe('0 ₴');
    expect(formatPriceUah(Number.POSITIVE_INFINITY)).toBe('0 ₴');
    expect(formatPriceUah('invalid')).toBe('0 ₴');
  });
});
