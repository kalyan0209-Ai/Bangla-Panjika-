export interface PanjikaLocation {
  id: string;
  name: string; // e.g., কলকাতা
  region: string; // e.g., পশ্চিমবঙ্গ
  lat: number;
  lng: number;
  tzOffsetMinutes: number; // IST = 330, BST = 360
  tzLabel: string; // e.g., IST
  isCustom?: boolean;
}

export const DEFAULT_LOCATION: PanjikaLocation = {
  id: 'kolkata',
  name: 'কলকাতা',
  region: 'পশ্চিমবঙ্গ',
  lat: 22.5726,
  lng: 88.3639,
  tzOffsetMinutes: 330,
  tzLabel: 'IST',
};

export const PRESET_LOCATIONS: readonly PanjikaLocation[] = [
  DEFAULT_LOCATION,
  { id: 'howrah', name: 'হাওড়া', region: 'পশ্চিমবঙ্গ', lat: 22.5958, lng: 88.2636, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'siliguri', name: 'শিলিগুড়ি', region: 'পশ্চিমবঙ্গ', lat: 26.7271, lng: 88.3953, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'asansol', name: 'আসানসোল', region: 'পশ্চিমবঙ্গ', lat: 23.6739, lng: 86.9524, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'durgapur', name: 'দুর্গাপুর', region: 'পশ্চিমবঙ্গ', lat: 23.5204, lng: 87.3119, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'bardhaman', name: 'বর্ধমান', region: 'পশ্চিমবঙ্গ', lat: 23.2324, lng: 87.8615, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'kharagpur', name: 'খড়গপুর', region: 'পশ্চিমবঙ্গ', lat: 22.346, lng: 87.232, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'medinipur', name: 'মেদিনীপুর', region: 'পশ্চিমবঙ্গ', lat: 22.4257, lng: 87.3199, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'haldia', name: 'হলদিয়া', region: 'পশ্চিমবঙ্গ', lat: 22.0667, lng: 88.0698, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'tamluk', name: 'তমলুক', region: 'পশ্চিমবঙ্গ', lat: 22.2995, lng: 87.9219, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'krishnanagar', name: 'কৃষ্ণনগর', region: 'পশ্চিমবঙ্গ', lat: 23.4012, lng: 88.4995, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'baharampur', name: 'বহরমপুর', region: 'পশ্চিমবঙ্গ', lat: 24.1, lng: 88.25, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'malda', name: 'মালদা', region: 'পশ্চিমবঙ্গ', lat: 25.0108, lng: 88.1411, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'bankura', name: 'বাঁকুড়া', region: 'পশ্চিমবঙ্গ', lat: 23.2313, lng: 87.0784, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'purulia', name: 'পুরুলিয়া', region: 'পশ্চিমবঙ্গ', lat: 23.3322, lng: 86.3616, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'coochbehar', name: 'কোচবিহার', region: 'পশ্চিমবঙ্গ', lat: 26.3242, lng: 89.4486, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'agartala', name: 'আগরতলা', region: 'ত্রিপুরা', lat: 23.8315, lng: 91.2868, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'guwahati', name: 'গুয়াহাটি', region: 'অসম', lat: 26.1445, lng: 91.7362, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'dhaka', name: 'ঢাকা', region: 'বাংলাদেশ', lat: 23.8103, lng: 90.4125, tzOffsetMinutes: 360, tzLabel: 'BST' },
  { id: 'delhi', name: 'দিল্লি', region: 'ভারত', lat: 28.6139, lng: 77.209, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'mumbai', name: 'মুম্বাই', region: 'মহারাষ্ট্র', lat: 19.076, lng: 72.8777, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'bengaluru', name: 'বেঙ্গালুরু', region: 'কর্ণাটক', lat: 12.9716, lng: 77.5946, tzOffsetMinutes: 330, tzLabel: 'IST' },
  { id: 'chennai', name: 'চেন্নাই', region: 'তামিলনাড়ু', lat: 13.0827, lng: 80.2707, tzOffsetMinutes: 330, tzLabel: 'IST' },
];

const STORAGE_KEY = 'bangla_panjika_location_v1';

export function loadSavedLocation(): PanjikaLocation {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_LOCATION;
    const parsed = JSON.parse(raw) as Partial<PanjikaLocation>;
    if (
      typeof parsed.lat === 'number' &&
      typeof parsed.lng === 'number' &&
      typeof parsed.name === 'string' &&
      typeof parsed.tzOffsetMinutes === 'number'
    ) {
      return {
        id: parsed.id ?? 'custom',
        name: parsed.name,
        region: parsed.region ?? 'বর্তমান অবস্থান',
        lat: parsed.lat,
        lng: parsed.lng,
        tzOffsetMinutes: parsed.tzOffsetMinutes,
        tzLabel: parsed.tzLabel ?? 'IST',
        isCustom: parsed.isCustom,
      };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_LOCATION;
}

export function saveLocation(loc: PanjikaLocation): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(loc));
  } catch {
    // ignore storage errors
  }
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Resolves GPS coordinates into either the nearest known Bengali city (within 65 km)
 * or a custom GPS location entry using browser's timezone offset.
 */
export function resolveLocationFromCoords(lat: number, lng: number): PanjikaLocation {
  let nearest: PanjikaLocation = PRESET_LOCATIONS[0];
  let bestKm = Infinity;
  for (const city of PRESET_LOCATIONS) {
    const km = haversineKm(lat, lng, city.lat, city.lng);
    if (km < bestKm) {
      bestKm = km;
      nearest = city;
    }
  }

  const browserTzMin = -new Date().getTimezoneOffset();
  const tzLabel = browserTzMin === 330 ? 'IST' : browserTzMin === 360 ? 'BST' : 'স্থানীয়';

  if (bestKm <= 65) {
    return {
      ...nearest,
      lat,
      lng,
      tzOffsetMinutes: browserTzMin || nearest.tzOffsetMinutes,
      tzLabel,
      isCustom: false,
    };
  }

  return {
    id: `gps-${lat.toFixed(2)}-${lng.toFixed(2)}`,
    name: 'আপনার অবস্থান',
    region: `নিকটস্থ: ${nearest.name}`,
    lat,
    lng,
    tzOffsetMinutes: browserTzMin,
    tzLabel,
    isCustom: true,
  };
}

export function formatCoordsBengali(lat: number, lng: number, toBn: (v: number | string) => string): string {
  const latDir = lat >= 0 ? 'উঃ' : 'দঃ';
  const lngDir = lng >= 0 ? 'পূঃ' : 'পঃ';
  return `${toBn(Math.abs(lat).toFixed(2))}° ${latDir}, ${toBn(Math.abs(lng).toFixed(2))}° ${lngDir}`;
}
