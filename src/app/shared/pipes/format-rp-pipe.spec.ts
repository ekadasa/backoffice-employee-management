import { FormatRpPipe, formatRpValue } from './format-rp-pipe';

describe('FormatRpPipe', () => {
  it('create an instance', () => {
    const pipe = new FormatRpPipe();
    expect(pipe).toBeTruthy();
  });

   it('formats into correct spec (Rp. xx.xxx,xx)', () => {
    expect(formatRpValue(8_000_000)).toBe('Rp. 8.000.000,00');
  });

  it('keeps two decimal places (for correctness)', () => {
    expect(formatRpValue(1_234_567.5)).toBe('Rp. 1.234.567,50');
  });

  it('returns Rp. 0,00 if value null or undefined', () => {
    expect(formatRpValue(null)).toBe('Rp. 0,00');
    expect(formatRpValue(undefined)).toBe('Rp. 0,00');
  });
});
