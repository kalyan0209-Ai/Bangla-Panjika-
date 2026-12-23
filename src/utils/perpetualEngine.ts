import { EVENTS_2027, type BengaliMonthStart, type CalendarEvent } from '../data/calendarData';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

function toBnDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)]);
}

function norm360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function signedAngleDiff(a: number, b: number): number {
  return ((a - b + 540) % 360) - 180;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatKey(y: number, m: number, d: number): string {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

function addDaysKey(key: string, delta: number): string {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d, 12, 0, 0, 0);
  dt.setDate(dt.getDate() + delta);
  return formatKey(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
}

function diffDaysKey(fromKey: string, toKey: string): number {
  const [fy, fm, fd] = fromKey.split('-').map(Number);
  const [ty, tm, td] = toKey.split('-').map(Number);
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86_400_000);
}

/** Gregorian date -> Julian Day (UTC hours) */
function jdFromUtc(year: number, month: number, day: number, utcHours = 0): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    utcHours / 24 +
    B -
    1524.5
  );
}

/** Julian Day -> Gregorian YYYY-MM-DD in IST (+05:30) */
function jdToIstDateKey(jd: number): string {
  const z = Math.floor(jd + 5.5 / 24 + 0.5);
  const alpha = Math.floor((z - 1867216.25) / 36524.25);
  const A = z < 2299161 ? z : z + 1 + alpha - Math.floor(alpha / 4);
  const B = A + 1524;
  const C = Math.floor((B - 122.1) / 365.25);
  const D = Math.floor(365.25 * C);
  const E = Math.floor((B - D) / 30.6001);
  const day = B - D - Math.floor(30.6001 * E);
  const month = E < 14 ? E - 1 : E - 13;
  const year = month > 2 ? C - 4716 : C - 4715;
  return formatKey(year, month, day);
}

function sunTropicalLon(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mr = degToRad(M);
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mr) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mr) +
    0.000289 * Math.sin(3 * Mr);
  return norm360(L0 + C);
}

function moonTropicalLon(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const L = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
  const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
  const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
  const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
  const F = norm360(93.272095 + 483202.0175233 * T - 0.0036539 * T * T);

  const Dr = degToRad(D);
  const Mr = degToRad(M);
  const Mpr = degToRad(Mp);
  const Fr = degToRad(F);

  const deltaL =
    6.288774 * Math.sin(Mpr) +
    1.274027 * Math.sin(2 * Dr - Mpr) +
    0.658314 * Math.sin(2 * Dr) +
    0.213618 * Math.sin(2 * Mpr) -
    0.185116 * Math.sin(Mr) -
    0.114332 * Math.sin(2 * Fr) +
    0.058793 * Math.sin(2 * Dr - 2 * Mpr) +
    0.057066 * Math.sin(2 * Dr - Mr - Mpr) +
    0.053322 * Math.sin(2 * Dr + Mpr) +
    0.045758 * Math.sin(2 * Dr - Mr) -
    0.040923 * Math.sin(Mr - Mpr) -
    0.03472 * Math.sin(Dr) -
    0.030383 * Math.sin(Mr + Mpr);

  return norm360(L + deltaL);
}

function lahiriAyanamsa(jd: number): number {
  const yearsSince2000 = (jd - 2451545.0) / 365.25;
  return 23.856 + yearsSince2000 * (50.290966 / 3600);
}

function sunSiderealLon(jd: number): number {
  return norm360(sunTropicalLon(jd) - lahiriAyanamsa(jd));
}

function moonElongation(jd: number): number {
  return norm360(moonTropicalLon(jd) - sunTropicalLon(jd));
}

const MONTH_SPECS: ReadonlyArray<{
  month: string;
  season: string;
  approxGregMonth: number; // 1..12
  targetLon: number; // sidereal degrees
  yearOffset: number; // bangabda = gregorianYear - yearOffset
}> = [
  { month: 'মাঘ', season: 'শীত', approxGregMonth: 1, targetLon: 270, yearOffset: 594 },
  { month: 'ফাল্গুন', season: 'বসন্ত', approxGregMonth: 2, targetLon: 300, yearOffset: 594 },
  { month: 'চৈত্র', season: 'বসন্ত', approxGregMonth: 3, targetLon: 330, yearOffset: 594 },
  { month: 'বৈশাখ', season: 'গ্রীষ্ম', approxGregMonth: 4, targetLon: 0, yearOffset: 593 },
  { month: 'জ্যৈষ্ঠ', season: 'গ্রীষ্ম', approxGregMonth: 5, targetLon: 30, yearOffset: 593 },
  { month: 'আষাঢ়', season: 'বর্ষা', approxGregMonth: 6, targetLon: 60, yearOffset: 593 },
  { month: 'শ্রাবণ', season: 'বর্ষা', approxGregMonth: 7, targetLon: 90, yearOffset: 593 },
  { month: 'ভাদ্র', season: 'শরৎ', approxGregMonth: 8, targetLon: 120, yearOffset: 593 },
  { month: 'আশ্বিন', season: 'শরৎ', approxGregMonth: 9, targetLon: 150, yearOffset: 593 },
  { month: 'কার্তিক', season: 'হেমন্ত', approxGregMonth: 10, targetLon: 180, yearOffset: 593 },
  { month: 'অগ্রহায়ণ', season: 'হেমন্ত', approxGregMonth: 11, targetLon: 210, yearOffset: 593 },
  { month: 'পৌষ', season: 'শীত', approxGregMonth: 12, targetLon: 240, yearOffset: 593 },
];

/** Exact West Bengal Surya Siddhanta overrides for late 2026 – Jan 2028 */
const EXACT_MONTH_OVERRIDES: Record<string, string> = {
  '2026-11': '2026-11-17',
  '2026-12': '2026-12-16',
  '2027-01': '2027-01-15',
  '2027-02': '2027-02-14',
  '2027-03': '2027-03-16',
  '2027-04': '2027-04-15',
  '2027-05': '2027-05-16',
  '2027-06': '2027-06-16',
  '2027-07': '2027-07-18',
  '2027-08': '2027-08-18',
  '2027-09': '2027-09-18',
  '2027-10': '2027-10-18',
  '2027-11': '2027-11-17',
  '2027-12': '2027-12-16',
  '2028-01': '2028-01-15',
};

const monthStartsCache = new Map<number, BengaliMonthStart[]>();

function computeSankrantiStartDate(
  gregYear: number,
  approxMonth: number,
  targetLon: number
): string {
  const overrideKey = `${gregYear}-${pad2(approxMonth)}`;
  if (EXACT_MONTH_OVERRIDES[overrideKey]) {
    return EXACT_MONTH_OVERRIDES[overrideKey];
  }

  let lo = jdFromUtc(gregYear, approxMonth, 1, 0);
  let hi = lo + 32;
  let prev = signedAngleDiff(sunSiderealLon(lo), targetLon);
  for (let i = 1; i <= 32; i++) {
    const cur = signedAngleDiff(sunSiderealLon(lo + i), targetLon);
    if (prev <= 0 && cur >= 0) {
      hi = lo + i;
      lo = lo + i - 1;
      break;
    }
    prev = cur;
  }
  for (let k = 0; k < 28; k++) {
    const mid = (lo + hi) / 2;
    if (signedAngleDiff(sunSiderealLon(mid), targetLon) < 0) lo = mid;
    else hi = mid;
  }
  const sankrantiJd = (lo + hi) / 2;
  // Bengal rule: Sankranti day ends the previous month; new month starts next calendar day.
  return jdToIstDateKey(sankrantiJd + 1);
}

/**
 * Returns the 15 ordered Bengali month boundaries surrounding a given Gregorian year:
 *   [0] Agrahayan (Y-1), [1] Poush (Y-1), [2..12] Magh..Agrahayan (Y),
 *   [13] Poush (Y), [14] Magh (Y+1)
 * So indices 1..13 cleanly cover the entire Gregorian year Y.
 */
export function getBengaliMonthBoundariesForYear(gregYear: number): BengaliMonthStart[] {
  const cached = monthStartsCache.get(gregYear);
  if (cached) return cached;

  const list: BengaliMonthStart[] = [
    {
      start: computeSankrantiStartDate(gregYear - 1, 11, 210),
      month: 'অগ্রহায়ণ',
      year: gregYear - 1 - 593,
      season: 'হেমন্ত',
    },
    {
      start: computeSankrantiStartDate(gregYear - 1, 12, 240),
      month: 'পৌষ',
      year: gregYear - 1 - 593,
      season: 'শীত',
    },
    ...MONTH_SPECS.map((spec) => ({
      start: computeSankrantiStartDate(gregYear, spec.approxGregMonth, spec.targetLon),
      month: spec.month,
      year: gregYear - spec.yearOffset,
      season: spec.season,
    })),
    {
      start: computeSankrantiStartDate(gregYear + 1, 1, 270),
      month: 'মাঘ',
      year: gregYear + 1 - 594,
      season: 'শীত',
    },
  ];

  monthStartsCache.set(gregYear, list);
  return list;
}

/** Returns exact nth weekday (weekday 0=Sun..6=Sat, n=1..4) in a given Gregorian month (1..12) */
function nthWeekdayOfMonth(year: number, month: number, weekday: number, n: number): string {
  const first = new Date(year, month - 1, 1, 12, 0, 0, 0);
  const offset = (weekday - first.getDay() + 7) % 7;
  const day = 1 + offset + (n - 1) * 7;
  return formatKey(year, month, day);
}

/** Gregorian Computus algorithm for Western Easter Sunday */
function easterSundayDateKey(year: number): string {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return formatKey(year, month, day);
}

/** Tabular Islamic (Hijri) date -> Gregorian YYYY-MM-DD */
function islamicToGregorianKey(hYear: number, hMonth: number, hDay: number): string {
  const jd =
    Math.floor((11 * hYear + 3) / 30) +
    354 * hYear +
    30 * hMonth -
    Math.floor((hMonth - 1) / 2) +
    hDay +
    1948440 -
    385;
  return jdToIstDateKey(jd);
}

/** Returns Gregorian YYYY-MM-DD keys where a given Hijri month/day occurs inside gregYear */
function findIslamicHolidayInYear(gregYear: number, hMonth: number, hDay: number): string[] {
  const approxHYear = Math.floor(((gregYear - 622) * 33) / 32);
  const out: string[] = [];
  for (let hy = approxHYear - 1; hy <= approxHYear + 2; hy++) {
    const key = islamicToGregorianKey(hy, hMonth, hDay);
    if (key.startsWith(`${gregYear}-`)) out.push(key);
  }
  return out;
}

/**
 * Finds the first date inside [startKey, endKey] whose target tithi (1..30)
 * prevails at approximate Kolkata morning/sunrise (or closest match when skipped).
 */
function findTithiDateInRange(
  startKey: string,
  endKey: string,
  targetTithi: number,
  sampleIstHour = 6.5
): string | null {
  const total = diffDaysKey(startKey, endKey);
  if (total < 0) return null;

  let prevKey: string | null = null;
  let prevDiff = Infinity;
  const targetDeg = (targetTithi - 0.5) * 12;

  for (let i = 0; i <= total; i++) {
    const k = addDaysKey(startKey, i);
    const [y, m, d] = k.split('-').map(Number);
    const jd = jdFromUtc(y, m, d, sampleIstHour - 5.5);
    const elong = moonElongation(jd);
    const tithiNum = Math.floor(elong / 12) + 1;
    if (tithiNum === targetTithi) return k;

    const absDiff = Math.abs(signedAngleDiff(elong, targetDeg));
    if (absDiff < prevDiff) {
      prevDiff = absDiff;
      prevKey = k;
    }
  }
  return prevKey && prevDiff <= 14 ? prevKey : null;
}

const eventsCache = new Map<number, CalendarEvent[]>();

/**
 * Returns all holidays, festivals & observances for ANY Gregorian year.
 * - For 2027: returns the exact user-provided EVENTS_2027 JSON untouched.
 * - For every other year: dynamically computes solar Sankranti dates,
 *   lunar tithi festivals, fixed/weekday observances, Good Friday, and Eid.
 */
export function getEventsForYear(gregYear: number): CalendarEvent[] {
  if (gregYear === 2027) {
    return [...EVENTS_2027];
  }

  const cached = eventsCache.get(gregYear);
  if (cached) return cached;

  const boundaries = getBengaliMonthBoundariesForYear(gregYear);
  const byMonth = (monthName: string, targetYear: number) => {
    const idx = boundaries.findIndex((b) => b.month === monthName && b.year === targetYear);
    if (idx < 0 || idx + 1 >= boundaries.length) return null;
    return {
      start: boundaries[idx].start,
      end: addDaysKey(boundaries[idx + 1].start, -1),
    };
  };

  const list: CalendarEvent[] = [];
  const push = (date: string | null | undefined, name: string, type: CalendarEvent['type']) => {
    if (!date || !date.startsWith(`${gregYear}-`)) return;
    list.push({ date, name, type });
  };

  // Fixed Gregorian holidays & observances
  push(formatKey(gregYear, 1, 1), "New Year's Day", 'holiday');
  push(formatKey(gregYear, 1, 12), 'স্বামী বিবেকানন্দ জয়ন্তী / জাতীয় যুব দিবস', 'holiday');
  push(formatKey(gregYear, 1, 23), 'নেতাজি জয়ন্তী', 'holiday');
  push(formatKey(gregYear, 1, 26), 'প্রজাতন্ত্র দিবস', 'holiday');
  push(formatKey(gregYear, 2, 14), "Valentine's Day", 'observance');
  push(formatKey(gregYear, 2, 21), 'আন্তর্জাতিক মাতৃভাষা দিবস', 'observance');
  push(formatKey(gregYear, 2, 28), 'জাতীয় বিজ্ঞান দিবস', 'observance');
  push(formatKey(gregYear, 3, 8), 'আন্তর্জাতিক নারী দিবস', 'observance');
  push(formatKey(gregYear, 4, 7), 'বিশ্ব স্বাস্থ্য দিবস', 'observance');
  push(formatKey(gregYear, 4, 14), 'ড. বি. আর. আম্বেদকর জয়ন্তী', 'holiday');
  push(formatKey(gregYear, 4, 22), 'Earth Day', 'observance');
  push(formatKey(gregYear, 5, 1), 'May Day', 'holiday');
  push(formatKey(gregYear, 5, 26), 'নজরুল জয়ন্তী', 'observance');
  push(formatKey(gregYear, 6, 5), 'বিশ্ব পরিবেশ দিবস', 'observance');
  push(formatKey(gregYear, 6, 21), 'আন্তর্জাতিক যোগ দিবস', 'observance');
  push(formatKey(gregYear, 7, 1), "Doctors' Day (ডা. বিধানচন্দ্র রায় জয়ন্তী)", 'observance');
  push(formatKey(gregYear, 8, 15), 'স্বাধীনতা দিবস', 'holiday');
  push(formatKey(gregYear, 8, 29), 'জাতীয় ক্রীড়া দিবস', 'observance');
  push(formatKey(gregYear, 9, 5), 'শিক্ষক দিবস', 'observance');
  push(formatKey(gregYear, 9, 14), 'হিন্দি দিবস', 'observance');
  push(formatKey(gregYear, 9, 15), "Engineers' Day", 'observance');
  push(formatKey(gregYear, 10, 2), 'গান্ধী জয়ন্তী', 'holiday');
  push(formatKey(gregYear, 11, 14), 'শিশু দিবস', 'observance');
  push(formatKey(gregYear, 12, 1), 'World AIDS Day', 'observance');
  push(formatKey(gregYear, 12, 25), 'বড়দিন (Christmas)', 'holiday');
  push(formatKey(gregYear, 12, 31), "New Year's Eve", 'observance');

  // Weekday-based observances
  push(nthWeekdayOfMonth(gregYear, 5, 0, 2), "Mother's Day", 'observance');
  push(nthWeekdayOfMonth(gregYear, 6, 0, 3), "Father's Day", 'observance');
  push(nthWeekdayOfMonth(gregYear, 8, 0, 1), 'Friendship Day', 'observance');

  // Good Friday (Easter Sunday - 2 days)
  push(addDaysKey(easterSundayDateKey(gregYear), -2), 'Good Friday', 'holiday');

  // Eid-ul-Fitr & Bakri Eid (approximate tabular Hijri)
  for (const d of findIslamicHolidayInYear(gregYear, 10, 1)) {
    push(d, 'ঈদ-উল-ফিতর', 'holiday');
  }
  for (const d of findIslamicHolidayInYear(gregYear, 12, 10)) {
    push(d, 'বকরি ঈদ', 'holiday');
  }

  // Solar Bengali-date festivals
  const prevBnYear = gregYear - 594;
  const newBnYear = gregYear - 593;
  const magh = byMonth('মাঘ', prevBnYear);
  const falgun = byMonth('ফাল্গুন', prevBnYear);
  const chaitra = byMonth('চৈত্র', prevBnYear);
  const baishakh = byMonth('বৈশাখ', newBnYear);
  const ashadh = byMonth('আষাঢ়', newBnYear);
  const shravan = byMonth('শ্রাবণ', newBnYear);
  const bhadra = byMonth('ভাদ্র', newBnYear);
  const ashwin = byMonth('আশ্বিন', newBnYear);
  const kartik = byMonth('কার্তিক', newBnYear);

  if (magh) {
    push(magh.start, 'মকর সংক্রান্তি / পৌষ পার্বণ', 'festival');
    push(findTithiDateInRange(magh.start, magh.end, 5, 8), 'সরস্বতী পূজা', 'festival');
  }
  if (falgun) {
    const shiv = findTithiDateInRange(falgun.start, falgun.end, 29, 18);
    push(shiv, 'মহাশিবরাত্রি', 'festival');
    const dol = findTithiDateInRange(falgun.start, addDaysKey(falgun.end, 5), 15, 7);
    if (dol) {
      push(dol, 'দোলযাত্রা', 'holiday');
      push(addDaysKey(dol, 1), 'হোলি', 'holiday');
    }
  }
  if (chaitra) {
    push(chaitra.end, 'চৈত্র সংক্রান্তি', 'festival');
  }
  if (baishakh) {
    push(baishakh.start, `পহেলা বৈশাখ / বাংলা নববর্ষ ${toBnDigits(newBnYear)}`, 'holiday');
    push(addDaysKey(baishakh.start, 24), 'রবীন্দ্র জয়ন্তী', 'holiday');
    push(findTithiDateInRange(baishakh.start, baishakh.end, 15, 8), 'বুদ্ধ পূর্ণিমা', 'holiday');
  }
  if (ashadh) {
    const rath = findTithiDateInRange(ashadh.start, ashadh.end, 2, 10);
    if (rath) {
      push(rath, 'রথযাত্রা', 'festival');
      push(addDaysKey(rath, 8), 'উল্টো রথ', 'observance');
    }
  }
  if (shravan) {
    push(addDaysKey(shravan.start, 21), 'বাইশে শ্রাবণ (রবীন্দ্র প্রয়াণ দিবস)', 'observance');
    push(findTithiDateInRange(shravan.start, addDaysKey(shravan.end, 3), 15, 8), 'রাখী পূর্ণিমা', 'festival');
  }
  if (bhadra) {
    push(findTithiDateInRange(bhadra.start, addDaysKey(bhadra.end, 3), 23, 22), 'জন্মাষ্টমী', 'holiday');
    push(bhadra.end, 'বিশ্বকর্মা পূজা', 'festival');
  }
  if (ashwin || kartik) {
    // Anchor Kali Puja to the Amavasya occurring while the Sun is in sidereal Tula (Kartik)
    const kStart = addDaysKey(kartik ? kartik.start : formatKey(gregYear, 10, 17), -1);
    const kEnd = kartik ? kartik.end : formatKey(gregYear, 11, 16);
    const kali = findTithiDateInRange(kStart, addDaysKey(kEnd, 1), 30, 19.5);

    if (kali) {
      // Mahalaya is the immediately preceding Amavasya (29-30 days before Kali Puja),
      // which automatically handles Adhika/Mala Maas years (e.g., 2026, 2029).
      const mahalaya = findTithiDateInRange(
        addDaysKey(kali, -32),
        addDaysKey(kali, -26),
        30,
        6.5
      );
      push(mahalaya, 'মহালয়া', 'holiday');

      const pujoAnchor = mahalaya ?? addDaysKey(kali, -29);
      const pujoEnd = addDaysKey(pujoAnchor, 14);
      push(findTithiDateInRange(addDaysKey(pujoAnchor, 4), pujoEnd, 6, 8), 'মহাষষ্ঠী', 'observance');
      push(findTithiDateInRange(addDaysKey(pujoAnchor, 5), pujoEnd, 7, 8), 'মহাসপ্তমী', 'holiday');
      push(findTithiDateInRange(addDaysKey(pujoAnchor, 6), pujoEnd, 8, 8), 'মহাষ্টমী', 'holiday');
      push(findTithiDateInRange(addDaysKey(pujoAnchor, 7), pujoEnd, 9, 8), 'মহানবমী', 'holiday');
      push(findTithiDateInRange(addDaysKey(pujoAnchor, 8), pujoEnd, 10, 8), 'বিজয়া দশমী', 'holiday');
      push(
        findTithiDateInRange(addDaysKey(pujoAnchor, 12), addDaysKey(pujoAnchor, 18), 15, 19),
        'কোজাগরী লক্ষ্মী পূজা',
        'holiday'
      );

      push(kali, 'কালী পূজা / দীপাবলি', 'holiday');
      push(addDaysKey(kali, 2), 'ভাইফোঁটা', 'holiday');
      push(addDaysKey(kali, 6), 'ছট পূজা', 'holiday');
      push(addDaysKey(kali, 9), 'জগদ্ধাত্রী পূজা (নবমী)', 'observance');
      push(findTithiDateInRange(addDaysKey(kali, 12), addDaysKey(kali, 17), 15, 8), 'গুরু নানক জয়ন্তী', 'holiday');
    }
  }

  // Merge duplicate-date events cleanly in sorted order
  list.sort((a, b) => a.date.localeCompare(b.date));
  eventsCache.set(gregYear, list);
  return list;
}

/** Returns combined events covering any date range [startKey, endKey] across years */
export function getEventsInDateRange(startKey: string, endKey: string): CalendarEvent[] {
  const sy = Number(startKey.slice(0, 4));
  const ey = Number(endKey.slice(0, 4));
  const combined: CalendarEvent[] = [];
  for (let y = sy; y <= ey; y++) {
    for (const ev of getEventsForYear(y)) {
      if (ev.date >= startKey && ev.date <= endKey) {
        combined.push(ev);
      }
    }
  }
  combined.sort((a, b) => a.date.localeCompare(b.date));
  return combined;
}
