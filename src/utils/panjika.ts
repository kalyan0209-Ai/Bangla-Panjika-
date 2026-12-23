import {
  BENGALI_WEEKDAYS_FULL,
  ENGLISH_MONTHS,
  KARANA_MOVABLE,
  KOLKATA_COORDS,
  NAKSHATRA_NAMES,
  TITHI_NAMES_KRISHNA,
  TITHI_NAMES_SHUKLA,
  YOGA_NAMES,
  type CalendarEvent,
  cleanEventName,
} from '../data/calendarData';
import { DEFAULT_LOCATION, type PanjikaLocation } from './locations';
import {
  getBengaliMonthBoundariesForYear,
  getEventsForYear,
  getEventsInDateRange,
} from './perpetualEngine';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function toBengaliDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)]);
}

/** Local-timezone safe YYYY-MM-DD key (avoids UTC shift bugs) */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

export function getTodayLocal(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
}

export function addDays(dateKey: string, days: number): string {
  const d = parseDateKey(dateKey);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

export function diffDays(fromKey: string, toKey: string): number {
  const [fy, fm, fd] = fromKey.split('-').map(Number);
  const [ty, tm, td] = toKey.split('-').map(Number);
  const fromUtc = Date.UTC(fy, fm - 1, fd);
  const toUtc = Date.UTC(ty, tm - 1, td);
  return Math.round((toUtc - fromUtc) / 86_400_000);
}

/** English month name + English numerals strictly per prompt spec */
export function formatEnglishDate(dateKey: string, includeYear = true): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const monthName = ENGLISH_MONTHS[m - 1] ?? '';
  return includeYear ? `${monthName} ${d}, ${y}` : `${monthName} ${d}`;
}

export function getBengaliWeekday(dateKey: string): { index: number; name: string } {
  const d = parseDateKey(dateKey);
  const index = d.getDay();
  return { index, name: BENGALI_WEEKDAYS_FULL[index] };
}

export interface BengaliDateInfo {
  day: number;
  dayBn: string;
  month: string;
  year: number;
  yearBn: string;
  season: string;
  formatted: string; // e.g., ১ মাঘ ১৪৩৩
  shortFormatted: string; // e.g., ১ মাঘ
  isSankrantiStart: boolean;
}

export function getBengaliDate(dateKey: string): BengaliDateInfo {
  const gregYear = Number(dateKey.slice(0, 4)) || new Date().getFullYear();
  const boundaries = getBengaliMonthBoundariesForYear(gregYear);
  let matched = boundaries[0];
  for (let i = 0; i < boundaries.length; i++) {
    if (dateKey >= boundaries[i].start) {
      matched = boundaries[i];
    } else {
      break;
    }
  }
  const day = diffDays(matched.start, dateKey) + 1;
  const dayBn = toBengaliDigits(day);
  const yearBn = toBengaliDigits(matched.year);
  return {
    day,
    dayBn,
    month: matched.month,
    year: matched.year,
    yearBn,
    season: matched.season,
    formatted: `${dayBn} ${matched.month} ${yearBn}`,
    shortFormatted: `${dayBn} ${matched.month}`,
    isSankrantiStart: day === 1,
  };
}

/** Returns unique Bengali month-year span overlapping a Gregorian month (0-indexed) */
export function getBengaliMonthSpan(year: number, monthIndex: number): string {
  const firstKey = toDateKey(new Date(year, monthIndex, 1));
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  const lastKey = toDateKey(new Date(year, monthIndex, lastDay));
  const firstBn = getBengaliDate(firstKey);
  const lastBn = getBengaliDate(lastKey);

  if (firstBn.month === lastBn.month && firstBn.year === lastBn.year) {
    return `${firstBn.month} ${firstBn.yearBn}`;
  }
  if (firstBn.year === lastBn.year) {
    return `${firstBn.month}–${lastBn.month} ${firstBn.yearBn}`;
  }
  return `${firstBn.month} ${firstBn.yearBn} – ${lastBn.month} ${lastBn.yearBn}`;
}

export interface BengaliMonthPage {
  index: number;
  month: string;
  year: number;
  yearBn: string;
  season: string;
  startKey: string;
  endKey: string;
  lengthDays: number;
  englishSpan: string;
  shortEnglishSpan: string;
}

/**
 * Pure single Bengali months covering ANY Gregorian year `gregYear`:
 * Poush (prev Bangabda, index 0) through Poush (new Bangabda, index 12) = 13 full Bengali months.
 */
export function getCalendarBengaliMonths(gregYear = new Date().getFullYear()): BengaliMonthPage[] {
  const boundaries = getBengaliMonthBoundariesForYear(gregYear);
  const pages: BengaliMonthPage[] = [];
  // Indices 1..13 cleanly cover the entire Gregorian year (Poush Y-1 .. Poush Y)
  for (let i = 1; i <= 13; i++) {
    const cur = boundaries[i];
    const next = boundaries[i + 1];
    const endKey = addDays(next.start, -1);
    const lengthDays = diffDays(cur.start, endKey) + 1;

    const [sy, sm, sd] = cur.start.split('-').map(Number);
    const [ey, em, ed] = endKey.split('-').map(Number);
    const smName = ENGLISH_MONTHS[sm - 1];
    const emName = ENGLISH_MONTHS[em - 1];

    const englishSpan =
      sy === ey
        ? sm === em
          ? `${smName} ${sd}–${ed}, ${sy}`
          : `${smName} ${sd} – ${emName} ${ed}, ${sy}`
        : `${smName} ${sd}, ${sy} – ${emName} ${ed}, ${ey}`;

    const shortEnglishSpan = `${smName.slice(0, 3)} ${sd} – ${emName.slice(0, 3)} ${ed}`;

    pages.push({
      index: pages.length,
      month: cur.month,
      year: cur.year,
      yearBn: toBengaliDigits(cur.year),
      season: cur.season,
      startKey: cur.start,
      endKey,
      lengthDays,
      englishSpan,
      shortEnglishSpan,
    });
  }
  return pages;
}

export function getBengaliMonthIndexForDate(
  dateKey: string,
  gregYear?: number
): number {
  const targetYear = gregYear ?? (Number(dateKey.slice(0, 4)) || new Date().getFullYear());
  const pages = getCalendarBengaliMonths(targetYear);
  const idx = pages.findIndex((p) => dateKey >= p.startKey && dateKey <= p.endKey);
  if (idx >= 0) return idx;
  if (dateKey < pages[0].startKey) return 0;
  return pages.length - 1;
}

export function getEventsForDateRange(
  startKey: string,
  endKey: string
): Array<CalendarEvent & { displayName: string }> {
  return getEventsInDateRange(startKey, endKey).map((e) => ({
    ...e,
    displayName: cleanEventName(e.name),
  }));
}

export function getEventsForDate(dateKey: string): Array<CalendarEvent & { displayName: string }> {
  const year = Number(dateKey.slice(0, 4)) || new Date().getFullYear();
  return getEventsForYear(year)
    .filter((e) => e.date === dateKey)
    .map((e) => ({
      ...e,
      displayName: cleanEventName(e.name),
    }));
}

export function getEventsForMonth(
  year: number,
  monthIndex: number
): Array<CalendarEvent & { displayName: string }> {
  const prefix = `${year}-${String(monthIndex + 1).padStart(2, '0')}-`;
  return getEventsForYear(year)
    .filter((e) => e.date.startsWith(prefix))
    .map((e) => ({
      ...e,
      displayName: cleanEventName(e.name),
    }));
}

/** Convert minutes from midnight IST to Bengali clock text (e.g., সকাল ৬:১৫) */
export function formatBengaliTime(totalMinutes: number, includePeriod = true): string {
  const wrapped = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const hour24 = Math.floor(wrapped / 60);
  const minute = wrapped % 60;
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const minStr = String(minute).padStart(2, '0');
  const timeText = `${toBengaliDigits(hour12)}:${toBengaliDigits(minStr)}`;

  if (!includePeriod) return timeText;

  let period = 'রাত';
  if (hour24 >= 4 && hour24 < 6) period = 'ভোর';
  else if (hour24 >= 6 && hour24 < 12) period = 'সকাল';
  else if (hour24 >= 12 && hour24 < 16) period = 'দুপুর';
  else if (hour24 >= 16 && hour24 < 18) period = 'বিকাল';
  else if (hour24 >= 18 && hour24 < 20) period = 'সন্ধ্যা';

  return `${period} ${timeText}`;
}

export function formatTimeRange(startMin: number, endMin: number): string {
  return `${formatBengaliTime(startMin)} – ${formatBengaliTime(endMin)}`;
}

export function formatDurationBengali(totalMinutes: number): string {
  const rounded = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(rounded / 60);
  const minutes = rounded % 60;
  if (minutes === 0) return `${toBengaliDigits(hours)} ঘণ্টা`;
  return `${toBengaliDigits(hours)} ঘণ্টা ${toBengaliDigits(minutes)} মিনিট`;
}

export function formatCurrentClockIST(date: Date): string {
  // Display browser local time formatted in Bengali 12-hour format
  const mins = date.getHours() * 60 + date.getMinutes();
  return formatBengaliTime(mins, true);
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function radToDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

function norm360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function getDayOfYear(year: number, month: number, day: number): number {
  const start = Date.UTC(year, 0, 1);
  const current = Date.UTC(year, month - 1, day);
  return Math.floor((current - start) / 86_400_000) + 1;
}

export interface SunTimes {
  sunriseMin: number;
  sunsetMin: number;
  solarNoonMin: number;
  dayLengthMin: number;
  nightLengthMin: number;
  sunriseText: string;
  sunsetText: string;
  dayLengthText: string;
  nightLengthText: string;
}

/** NOAA solar elevation formula for any lat/lng and timezone offset */
export function calculateSunTimes(
  dateKey: string,
  location: PanjikaLocation = DEFAULT_LOCATION
): SunTimes {
  const [y, m, d] = dateKey.split('-').map(Number);
  const n = getDayOfYear(y, m, d);
  const isLeap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const daysInYear = isLeap ? 366 : 365;

  // Fractional year in radians
  const gamma = ((2 * Math.PI) / daysInYear) * (n - 1);

  // Equation of time (minutes)
  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  // Solar declination (radians)
  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const latRad = degToRad(location.lat ?? KOLKATA_COORDS.lat);
  const zenithRad = degToRad(90.833);

  const cosHa =
    Math.cos(zenithRad) / (Math.cos(latRad) * Math.cos(decl)) -
    Math.tan(latRad) * Math.tan(decl);

  const clampedCosHa = Math.max(-1, Math.min(1, cosHa));
  const haDeg = radToDeg(Math.acos(clampedCosHa));

  const tzOffset = location.tzOffsetMinutes ?? KOLKATA_COORDS.tzOffsetMinutes;
  const solarNoonMin = 720 - 4 * (location.lng ?? KOLKATA_COORDS.lng) - eqTime + tzOffset;
  const sunriseMin = solarNoonMin - 4 * haDeg;
  const sunsetMin = solarNoonMin + 4 * haDeg;
  const dayLengthMin = sunsetMin - sunriseMin;
  const nightLengthMin = 1440 - dayLengthMin;

  return {
    sunriseMin,
    sunsetMin,
    solarNoonMin,
    dayLengthMin,
    nightLengthMin,
    sunriseText: formatBengaliTime(sunriseMin),
    sunsetText: formatBengaliTime(sunsetMin),
    dayLengthText: formatDurationBengali(dayLengthMin),
    nightLengthText: formatDurationBengali(nightLengthMin),
  };
}

/** Julian Day from UTC calendar date and fractional day */
function julianDayFromUtc(
  dateKey: string,
  localMinutes: number,
  tzOffsetMinutes = KOLKATA_COORDS.tzOffsetMinutes
): number {
  const [year, month, day] = dateKey.split('-').map(Number);
  const utcHours = (localMinutes - tzOffsetMinutes) / 60;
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

/** Approximate tropical solar longitude (deg) via Meeus */
function sunTropicalLongitude(jd: number): number {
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

/** Approximate tropical lunar longitude (deg) via Meeus principal terms */
function moonTropicalLongitude(jd: number): number {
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

/** Lahiri ayanamsa approx for epoch ~2000–2030 */
function lahiriAyanamsa(jd: number): number {
  const yearsSince2000 = (jd - 2451545.0) / 365.25;
  return 23.856 + yearsSince2000 * (50.290966 / 3600);
}

export type SpecialTithiFlag = 'ekadashi' | 'purnima' | 'amavasya' | null;

export interface PanjikaDetails {
  dateKey: string;
  englishDate: string;
  weekdayIndex: number;
  weekdayName: string;
  bengali: BengaliDateInfo;
  sun: SunTimes;
  paksha: string;
  tithiName: string;
  tithiNumber: number; // 1..30
  specialTithi: SpecialTithiFlag;
  tithiProgressPercent: number;
  nakshatra: string;
  yoga: string;
  karana: string;
  brahmaMuhurta: string;
  abhijitMuhurta: string;
  abhijitNote: string | null;
  rahuKal: string;
  amritYoga: string;
  mahendraYoga: string;
  moonPhaseRatio: number; // 0 = New Moon, 0.5 = Full Moon
  events: Array<CalendarEvent & { displayName: string }>;
}

const RAHU_SEGMENT_BY_WEEKDAY = [8, 2, 7, 5, 6, 4, 3] as const;

// Traditional Bengal panjika-inspired auspicious weekday daytime fractions [startFrac, endFrac]
const AMRIT_WINDOWS_BY_WEEKDAY: ReadonlyArray<[number, number]> = [
  [0.14, 0.28], // রবি
  [0.06, 0.2],  // সোম
  [0.34, 0.48], // মঙ্গল
  [0.12, 0.26], // বুধ
  [0.54, 0.68], // বৃহঃ
  [0.24, 0.38], // শুক্র
  [0.42, 0.56], // শনি
];

const MAHENDRA_WINDOWS_BY_WEEKDAY: ReadonlyArray<[number, number]> = [
  [0.56, 0.72], // রবি
  [0.38, 0.52], // সোম
  [0.08, 0.21], // মঙ্গল
  [0.62, 0.76], // বুধ
  [0.22, 0.35], // বৃহঃ
  [0.64, 0.78], // শুক্র
  [0.05, 0.17], // শনি
];

function getKaranaName(halfTithiIndex: number): string {
  if (halfTithiIndex === 0) return 'কিন্তুঘ্ন';
  if (halfTithiIndex === 57) return 'শকুনি';
  if (halfTithiIndex === 58) return 'চতুষ্পাদ';
  if (halfTithiIndex === 59) return 'নাগ';
  return KARANA_MOVABLE[(halfTithiIndex - 1) % 7];
}

export function getPanjikaDetails(
  dateKey: string,
  location: PanjikaLocation = DEFAULT_LOCATION
): PanjikaDetails {
  const { index: weekdayIndex, name: weekdayName } = getBengaliWeekday(dateKey);
  const bengali = getBengaliDate(dateKey);
  const sun = calculateSunTimes(dateKey, location);
  const events = getEventsForDate(dateKey);

  // Compute lunar/solar longitude at local sunrise (Udayatithi standard)
  const jdSunrise = julianDayFromUtc(dateKey, sun.sunriseMin, location.tzOffsetMinutes);
  const sunTrop = sunTropicalLongitude(jdSunrise);
  const moonTrop = moonTropicalLongitude(jdSunrise);
  const ayanamsa = lahiriAyanamsa(jdSunrise);

  const sunSid = norm360(sunTrop - ayanamsa);
  const moonSid = norm360(moonTrop - ayanamsa);

  const elongation = norm360(moonTrop - sunTrop);
  const tithiIndex0 = Math.floor(elongation / 12); // 0..29
  const tithiNumber = tithiIndex0 + 1;
  const isShukla = tithiIndex0 < 15;
  const paksha = isShukla ? 'শুক্লপক্ষ' : 'কৃষ্ণপক্ষ';
  const tithiName = isShukla
    ? TITHI_NAMES_SHUKLA[tithiIndex0]
    : TITHI_NAMES_KRISHNA[tithiIndex0 - 15];

  const tithiProgressPercent = Math.round(((elongation % 12) / 12) * 100);

  let specialTithi: SpecialTithiFlag = null;
  if (tithiNumber === 15) specialTithi = 'purnima';
  else if (tithiNumber === 30) specialTithi = 'amavasya';
  else if (tithiNumber === 11 || tithiNumber === 26) specialTithi = 'ekadashi';

  const nakshatraIndex = Math.floor(moonSid / (360 / 27)) % 27;
  const yogaIndex = Math.floor(norm360(sunSid + moonSid) / (360 / 27)) % 27;
  const halfTithiIndex = Math.floor(elongation / 6) % 60;

  // Auspicious & inauspicious windows
  const brahmaStart = sun.sunriseMin - 96;
  const brahmaEnd = sun.sunriseMin - 48;

  const abhijitStart = sun.solarNoonMin - 24;
  const abhijitEnd = sun.solarNoonMin + 24;
  const abhijitNote =
    weekdayIndex === 3 ? 'বুধবারে অভিজিৎ মুহূর্ত সাধারণত বর্জনীয়' : null;

  const rahuSegment = RAHU_SEGMENT_BY_WEEKDAY[weekdayIndex];
  const segmentLen = sun.dayLengthMin / 8;
  const rahuStart = sun.sunriseMin + (rahuSegment - 1) * segmentLen;
  const rahuEnd = rahuStart + segmentLen;

  const [amritS, amritE] = AMRIT_WINDOWS_BY_WEEKDAY[weekdayIndex];
  const [mahS, mahE] = MAHENDRA_WINDOWS_BY_WEEKDAY[weekdayIndex];

  return {
    dateKey,
    englishDate: formatEnglishDate(dateKey, true),
    weekdayIndex,
    weekdayName,
    bengali,
    sun,
    paksha,
    tithiName,
    tithiNumber,
    specialTithi,
    tithiProgressPercent,
    nakshatra: NAKSHATRA_NAMES[nakshatraIndex],
    yoga: YOGA_NAMES[yogaIndex],
    karana: getKaranaName(halfTithiIndex),
    brahmaMuhurta: formatTimeRange(brahmaStart, brahmaEnd),
    abhijitMuhurta: formatTimeRange(abhijitStart, abhijitEnd),
    abhijitNote,
    rahuKal: formatTimeRange(rahuStart, rahuEnd),
    amritYoga: formatTimeRange(
      sun.sunriseMin + sun.dayLengthMin * amritS,
      sun.sunriseMin + sun.dayLengthMin * amritE
    ),
    mahendraYoga: formatTimeRange(
      sun.sunriseMin + sun.dayLengthMin * mahS,
      sun.sunriseMin + sun.dayLengthMin * mahE
    ),
    moonPhaseRatio: elongation / 360,
    events,
  };
}
