import { beforeEach, describe, expect, it } from 'vitest';
import { SCHEMA_VERSION, SETTINGS_KEY, loadSettings, saveSettings } from './storage';
import { defaultSettings } from './types';

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('保存がなければ初期設定を返す', () => {
    expect(loadSettings()).toEqual(defaultSettings());
    expect(SETTINGS_KEY).toBe('world-clock-settings');
  });

  it('保存した設定を読み戻せる', () => {
    saveSettings({ cityIds: ['tokyo', 'seoul'], hour12: true });
    expect(loadSettings()).toEqual({ cityIds: ['tokyo', 'seoul'], hour12: true });
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}') as { version: number };
    expect(raw.version).toBe(SCHEMA_VERSION);
  });

  it('壊れたJSON・未知バージョンは初期設定として扱う', () => {
    localStorage.setItem(SETTINGS_KEY, '{broken');
    expect(loadSettings()).toEqual(defaultSettings());
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ version: 99, settings: { cityIds: ['seoul'], hour12: true } }),
    );
    expect(loadSettings()).toEqual(defaultSettings());
  });

  it('未知・重複の都市idを取り除き、空なら初期都市に戻す', () => {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({
        version: SCHEMA_VERSION,
        settings: { cityIds: ['seoul', 'seoul', 'unknown-city', 42], hour12: 'yes' },
      }),
    );
    expect(loadSettings()).toEqual({ cityIds: ['seoul'], hour12: false });
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ version: SCHEMA_VERSION, settings: { cityIds: [], hour12: true } }),
    );
    expect(loadSettings()).toEqual({ cityIds: defaultSettings().cityIds, hour12: true });
  });

  it('settings がオブジェクトでなければ初期設定を返す', () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ version: SCHEMA_VERSION, settings: null }));
    expect(loadSettings()).toEqual(defaultSettings());
  });
});
