/** 世界時計で選べる都市。timeZone は IANA タイムゾーン名。 */
export interface City {
  id: string;
  name: string;
  country: string;
  timeZone: string;
}

/** 追加できる都市の一覧。 */
export const CITIES: City[] = [
  { id: 'tokyo', name: '東京', country: '日本', timeZone: 'Asia/Tokyo' },
  { id: 'seoul', name: 'ソウル', country: '韓国', timeZone: 'Asia/Seoul' },
  { id: 'shanghai', name: '上海', country: '中国', timeZone: 'Asia/Shanghai' },
  { id: 'singapore', name: 'シンガポール', country: 'シンガポール', timeZone: 'Asia/Singapore' },
  { id: 'dubai', name: 'ドバイ', country: 'アラブ首長国連邦', timeZone: 'Asia/Dubai' },
  { id: 'london', name: 'ロンドン', country: 'イギリス', timeZone: 'Europe/London' },
  { id: 'paris', name: 'パリ', country: 'フランス', timeZone: 'Europe/Paris' },
  { id: 'berlin', name: 'ベルリン', country: 'ドイツ', timeZone: 'Europe/Berlin' },
  { id: 'new-york', name: 'ニューヨーク', country: 'アメリカ', timeZone: 'America/New_York' },
  { id: 'chicago', name: 'シカゴ', country: 'アメリカ', timeZone: 'America/Chicago' },
  { id: 'los-angeles', name: 'ロサンゼルス', country: 'アメリカ', timeZone: 'America/Los_Angeles' },
  { id: 'honolulu', name: 'ホノルル', country: 'アメリカ', timeZone: 'Pacific/Honolulu' },
  { id: 'toronto', name: 'トロント', country: 'カナダ', timeZone: 'America/Toronto' },
  { id: 'sao-paulo', name: 'サンパウロ', country: 'ブラジル', timeZone: 'America/Sao_Paulo' },
  { id: 'sydney', name: 'シドニー', country: 'オーストラリア', timeZone: 'Australia/Sydney' },
  {
    id: 'auckland',
    name: 'オークランド',
    country: 'ニュージーランド',
    timeZone: 'Pacific/Auckland',
  },
];

/** 初期表示の都市。 */
export const DEFAULT_CITY_IDS: string[] = [
  'tokyo',
  'london',
  'paris',
  'new-york',
  'los-angeles',
  'sydney',
];

/** 保存する設定。表示中の都市と12時間表示かどうか。 */
export interface ClockSettings {
  cityIds: string[];
  hour12: boolean;
}

/** 初期設定。 */
export function defaultSettings(): ClockSettings {
  return { cityIds: [...DEFAULT_CITY_IDS], hour12: false };
}

/** id から都市を探す。なければ undefined。 */
export function findCity(id: string): City | undefined {
  return CITIES.find((city) => city.id === id);
}
