import { describe, expect, it } from 'vitest';
import { addCity, availableCities, formatCityClock, removeCity } from './logic';
import { findCity } from './types';

const tokyo = findCity('tokyo')!;
const london = findCity('london')!;
const newYork = findCity('new-york')!;
// 2026-01-15T00:00:00Z = 東京 1/15 09:00、ロンドン 1/15 00:00、ニューヨーク 1/14 19:00
const now = new Date('2026-01-15T00:00:00Z');

describe('formatCityClock', () => {
  it('東京はUTC+9で日付・曜日も表示する', () => {
    const clock = formatCityClock(now, tokyo, false);
    expect(clock.time).toBe('09:00:00');
    expect(clock.dateLabel).toContain('2026年1月15日');
    expect(clock.dateLabel).toContain('木');
    expect(clock.offsetLabel).toContain('GMT+9');
  });
  it('ロンドンとニューヨークは日付がずれる', () => {
    expect(formatCityClock(now, london, false).time).toBe('00:00:00');
    const ny = formatCityClock(now, newYork, false);
    expect(ny.time).toBe('19:00:00');
    expect(ny.dateLabel).toContain('1月14日');
  });
  it('12時間表示では午前・午後が付く', () => {
    expect(formatCityClock(now, tokyo, true).time).toContain('午前');
    expect(formatCityClock(now, tokyo, true).time).toContain('9:00:00');
    expect(formatCityClock(now, newYork, true).time).toContain('午後');
  });
  it('夏時間のロンドンはUTC+1になる', () => {
    const summer = new Date('2026-07-15T00:00:00Z');
    const clock = formatCityClock(summer, london, false);
    expect(clock.time).toBe('01:00:00');
    expect(clock.offsetLabel).toContain('GMT+1');
  });
});

describe('都市の追加・削除', () => {
  it('追加できる都市は表示中を除く', () => {
    const available = availableCities(['tokyo', 'london']);
    expect(available.some((city) => city.id === 'tokyo')).toBe(false);
    expect(available.some((city) => city.id === 'seoul')).toBe(true);
  });
  it('都市を追加でき、重複と未知のidは無視する', () => {
    expect(addCity(['tokyo'], 'seoul')).toEqual(['tokyo', 'seoul']);
    expect(addCity(['tokyo'], 'tokyo')).toEqual(['tokyo']);
    expect(addCity(['tokyo'], 'unknown-city')).toEqual(['tokyo']);
  });
  it('都市を削除でき、最後の1都市は削除しない', () => {
    expect(removeCity(['tokyo', 'paris'], 'paris')).toEqual(['tokyo']);
    expect(removeCity(['tokyo'], 'tokyo')).toEqual(['tokyo']);
  });
});
