import { FormatDatePipe, formatDateValue } from './format-date-pipe';

describe('FormatDatePipe', () => {
  it('create an instance', () => {
    const pipe = new FormatDatePipe();
    expect(pipe).toBeTruthy();
  });

  it('formats YYYY-MM-DD string as a readable date', () => {
    expect(formatDateValue('1996-10-11')).toBe('11 Oktober 1996');
  });

  it('formats Date object as readable date', () => {
    expect(formatDateValue(new Date(1991, 0, 1))).toBe('01 Januari 1991');
  });

  it('returns "-" for invalid date', () => {
    expect(formatDateValue(null)).toBe('-');
    expect(formatDateValue(undefined)).toBe('-');
    expect(formatDateValue('random-string')).toBe('-');
  });
});
