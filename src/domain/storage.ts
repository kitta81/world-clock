import { defaultSettings, findCity, type ClockSettings } from './types';

/**
 * 世界時計の設定を localStorage に保存する（spec.md「保存仕様」参照）。
 * 現在時刻そのものは保存しない。
 */
export const SETTINGS_KEY = 'world-clock-settings';
export const SCHEMA_VERSION = 1;

function normalizeSettings(value: unknown): ClockSettings {
  const fallback = defaultSettings();
  if (typeof value !== 'object' || value === null) return fallback;
  const record = value as Record<string, unknown>;
  const cityIds = Array.isArray(record.cityIds)
    ? [
        ...new Set(
          record.cityIds.filter((id): id is string => typeof id === 'string' && !!findCity(id)),
        ),
      ]
    : [];
  return {
    cityIds: cityIds.length > 0 ? cityIds : fallback.cityIds,
    hour12: typeof record.hour12 === 'boolean' ? record.hour12 : fallback.hour12,
  };
}

export function loadSettings(): ClockSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaultSettings();
    const parsed = JSON.parse(raw) as { version?: unknown; settings?: unknown };
    if (parsed.version !== SCHEMA_VERSION) return defaultSettings();
    return normalizeSettings(parsed.settings);
  } catch {
    return defaultSettings();
  }
}

export function saveSettings(settings: ClockSettings): void {
  try {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ version: SCHEMA_VERSION, settings: normalizeSettings(settings) }),
    );
  } catch {
    // 保存できなくても時計自体は続けられるよう、例外は握りつぶす
  }
}
