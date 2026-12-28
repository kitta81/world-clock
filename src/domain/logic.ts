import { CITIES, findCity, type City } from './types';

/**
 * 世界時計の純粋な整形・都市選択（spec.md「表示の仕様」参照）。
 * 時刻変換は Intl.DateTimeFormat の timeZone に任せ、夏時間も自動で追随する。
 */
export interface CityClock {
  time: string;
  dateLabel: string;
  offsetLabel: string;
}

/** 指定都市の現在時刻・日付・曜日・UTCオフセットを整形する。 */
export function formatCityClock(now: Date, city: City, hour12: boolean): CityClock {
  const time = new Intl.DateTimeFormat('ja-JP', {
    timeZone: city.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: hour12 ? 'h12' : 'h23',
  }).format(now);
  const dateLabel = new Intl.DateTimeFormat('ja-JP', {
    timeZone: city.timeZone,
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(now);
  const offsetParts = new Intl.DateTimeFormat('ja-JP', {
    timeZone: city.timeZone,
    hour: '2-digit',
    timeZoneName: 'shortOffset',
  }).formatToParts(now);
  const offsetLabel =
    offsetParts.find((part) => part.type === 'timeZoneName')?.value ?? city.timeZone;
  return { time, dateLabel, offsetLabel };
}

/** まだ表示していない、追加できる都市。 */
export function availableCities(cityIds: string[]): City[] {
  return CITIES.filter((city) => !cityIds.includes(city.id));
}

/** 都市を追加する。未知の id と重複は無視する。 */
export function addCity(cityIds: string[], id: string): string[] {
  if (!findCity(id) || cityIds.includes(id)) return [...cityIds];
  return [...cityIds, id];
}

/** 都市を削除する。最後の1都市は削除しない。 */
export function removeCity(cityIds: string[], id: string): string[] {
  if (cityIds.length <= 1) return [...cityIds];
  return cityIds.filter((cityId) => cityId !== id);
}
