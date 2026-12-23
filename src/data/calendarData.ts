export type EventType = 'holiday' | 'festival' | 'observance';

export interface CalendarEvent {
  date: string; // YYYY-MM-DD
  name: string; // Raw name from source JSON (~ stripped on render)
  type: EventType;
}

export interface BengaliMonthStart {
  start: string; // YYYY-MM-DD inclusive
  month: string; // Bengali month name
  year: number;  // Bangabda year (numeric; rendered in Bengali numerals)
  season: string; // Bengali ritu
}

export const KOLKATA_COORDS = {
  lat: 22.5726,
  lng: 88.3639,
  tzOffsetMinutes: 330, // IST +05:30
};

export const ENGLISH_MONTHS: readonly string[] = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const BENGALI_WEEKDAYS_SHORT: readonly string[] = [
  'রবি',
  'সোম',
  'মঙ্গল',
  'বুধ',
  'বৃহঃ',
  'শুক্র',
  'শনি',
];

export const BENGALI_WEEKDAYS_FULL: readonly string[] = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
  'শুক্রবার',
  'শনিবার',
];

/**
 * Hardcoded West Bengal (Surya Siddhanta) Bengali month start dates
 * covering late Dec 2026 (Poush 1433) through Jan 2028 boundary
 * (Poush–Chaitra 1433 and Baishakh–Poush 1434).
 */
export const BENGALI_MONTH_STARTS: readonly BengaliMonthStart[] = [
  { start: '2026-11-17', month: 'অগ্রহায়ণ', year: 1433, season: 'হেমন্ত' },
  { start: '2026-12-16', month: 'পৌষ', year: 1433, season: 'শীত' },
  { start: '2027-01-15', month: 'মাঘ', year: 1433, season: 'শীত' },
  { start: '2027-02-14', month: 'ফাল্গুন', year: 1433, season: 'বসন্ত' },
  { start: '2027-03-16', month: 'চৈত্র', year: 1433, season: 'বসন্ত' },
  { start: '2027-04-15', month: 'বৈশাখ', year: 1434, season: 'গ্রীষ্ম' },
  { start: '2027-05-16', month: 'জ্যৈষ্ঠ', year: 1434, season: 'গ্রীষ্ম' },
  { start: '2027-06-16', month: 'আষাঢ়', year: 1434, season: 'বর্ষা' },
  { start: '2027-07-18', month: 'শ্রাবণ', year: 1434, season: 'বর্ষা' },
  { start: '2027-08-18', month: 'ভাদ্র', year: 1434, season: 'শরৎ' },
  { start: '2027-09-18', month: 'আশ্বিন', year: 1434, season: 'শরৎ' },
  { start: '2027-10-18', month: 'কার্তিক', year: 1434, season: 'হেমন্ত' },
  { start: '2027-11-17', month: 'অগ্রহায়ণ', year: 1434, season: 'হেমন্ত' },
  { start: '2027-12-16', month: 'পৌষ', year: 1434, season: 'শীত' },
  { start: '2028-01-15', month: 'মাঘ', year: 1434, season: 'শীত' },
];

export const TITHI_NAMES_SHUKLA: readonly string[] = [
  'প্রতিপদ',
  'দ্বিতীয়া',
  'তৃতীয়া',
  'চতুর্থী',
  'পঞ্চমী',
  'ষষ্ঠী',
  'সপ্তমী',
  'অষ্টমী',
  'নবমী',
  'দশমী',
  'একাদশী',
  'দ্বাদশী',
  'ত্রয়োদশী',
  'চতুর্দশী',
  'পূর্ণিমা',
];

export const TITHI_NAMES_KRISHNA: readonly string[] = [
  'প্রতিপদ',
  'দ্বিতীয়া',
  'তৃতীয়া',
  'চতুর্থী',
  'পঞ্চমী',
  'ষষ্ঠী',
  'সপ্তমী',
  'অষ্টমী',
  'নবমী',
  'দশমী',
  'একাদশী',
  'দ্বাদশী',
  'ত্রয়োদশী',
  'চতুর্দশী',
  'অমাবস্যা',
];

export const NAKSHATRA_NAMES: readonly string[] = [
  'অশ্বিনী',
  'ভরণী',
  'কৃত্তিকা',
  'রোহিণী',
  'মৃগশিরা',
  'আর্দ্রা',
  'পুনর্বসু',
  'পুষ্যা',
  'অশ্লেষা',
  'মঘা',
  'পূর্বফাল্গুনী',
  'উত্তরফাল্গুনী',
  'হস্তা',
  'চিত্রা',
  'স্বাতী',
  'বিশাখা',
  'অনুরাধা',
  'জ্যেষ্ঠা',
  'মূলা',
  'পূর্বাষাঢ়া',
  'উত্তরাষাঢ়া',
  'শ্রবণা',
  'ধনিষ্ঠা',
  'শতভিষা',
  'পূর্বভাদ্রপদ',
  'উত্তরভাদ্রপদ',
  'রেবতী',
];

export const YOGA_NAMES: readonly string[] = [
  'বিষ্কুম্ভ',
  'প্রীতি',
  'আয়ুষ্মান',
  'সৌভাগ্য',
  'শোভন',
  'অতিগণ্ড',
  'সুকর্মা',
  'ধৃতি',
  'শূল',
  'গণ্ড',
  'বৃদ্ধি',
  'ধ্রুব',
  'ব্যাঘাত',
  'হর্ষণ',
  'বজ্র',
  'সিদ্ধি',
  'ব্যতীপাত',
  'বরীয়ান',
  'পরিঘ',
  'শিব',
  'সিদ্ধ',
  'সাধ্য',
  'শুভ',
  'শুক্ল',
  'ব্রহ্ম',
  'ঐন্দ্র',
  'বৈধৃতি',
];

export const KARANA_MOVABLE: readonly string[] = [
  'বব',
  'বালব',
  'কৌলব',
  'তৈতিল',
  'গর',
  'বণিজ',
  'বিষ্টি',
];

/**
 * Exact 2027 Events, Holidays & Observances JSON
 * Note: Any `~` symbol is stripped during rendering via cleanEventName().
 */
export const EVENTS_2027: readonly CalendarEvent[] = [
  { date: '2027-01-01', name: "New Year's Day", type: 'holiday' },
  { date: '2027-01-12', name: 'স্বামী বিবেকানন্দ জয়ন্তী / জাতীয় যুব দিবস', type: 'holiday' },
  { date: '2027-01-15', name: 'মকর সংক্রান্তি / পৌষ পার্বণ', type: 'festival' },
  { date: '2027-01-23', name: 'নেতাজি জয়ন্তী', type: 'holiday' },
  { date: '2027-01-26', name: 'প্রজাতন্ত্র দিবস', type: 'holiday' },
  { date: '2027-02-11', name: 'সরস্বতী পূজা ~', type: 'festival' },
  { date: '2027-02-14', name: "Valentine's Day", type: 'observance' },
  { date: '2027-02-21', name: 'আন্তর্জাতিক মাতৃভাষা দিবস', type: 'observance' },
  { date: '2027-02-28', name: 'জাতীয় বিজ্ঞান দিবস', type: 'observance' },
  { date: '2027-03-06', name: 'মহাশিবরাত্রি ~', type: 'festival' },
  { date: '2027-03-08', name: 'আন্তর্জাতিক নারী দিবস', type: 'observance' },
  { date: '2027-03-10', name: 'ঈদ-উল-ফিতর ~', type: 'holiday' },
  { date: '2027-03-22', name: 'দোলযাত্রা ~', type: 'holiday' },
  { date: '2027-03-23', name: 'হোলি ~', type: 'holiday' },
  { date: '2027-03-26', name: 'Good Friday', type: 'holiday' },
  { date: '2027-04-07', name: 'বিশ্ব স্বাস্থ্য দিবস', type: 'observance' },
  { date: '2027-04-14', name: 'ড. বি. আর. আম্বেদকর জয়ন্তী / চৈত্র সংক্রান্তি', type: 'holiday' },
  { date: '2027-04-15', name: 'পহেলা বৈশাখ / বাংলা নববর্ষ ১৪৩৪', type: 'holiday' },
  { date: '2027-04-22', name: 'Earth Day', type: 'observance' },
  { date: '2027-05-01', name: 'May Day', type: 'holiday' },
  { date: '2027-05-09', name: "রবীন্দ্র জয়ন্তী / Mother's Day", type: 'holiday' },
  { date: '2027-05-17', name: 'বকরি ঈদ ~', type: 'holiday' },
  { date: '2027-05-20', name: 'বুদ্ধ পূর্ণিমা ~', type: 'holiday' },
  { date: '2027-05-26', name: 'নজরুল জয়ন্তী', type: 'observance' },
  { date: '2027-06-05', name: 'বিশ্ব পরিবেশ দিবস', type: 'observance' },
  { date: '2027-06-20', name: "Father's Day", type: 'observance' },
  { date: '2027-06-21', name: 'আন্তর্জাতিক যোগ দিবস', type: 'observance' },
  { date: '2027-07-01', name: "Doctors' Day (ডা. বিধানচন্দ্র রায় জয়ন্তী)", type: 'observance' },
  { date: '2027-07-05', name: 'রথযাত্রা ~', type: 'festival' },
  { date: '2027-07-13', name: 'উল্টো রথ ~', type: 'observance' },
  { date: '2027-07-22', name: 'বাইশে শ্রাবণ (রবীন্দ্র প্রয়াণ দিবস)', type: 'observance' },
  { date: '2027-08-01', name: 'Friendship Day', type: 'observance' },
  { date: '2027-08-15', name: 'স্বাধীনতা দিবস', type: 'holiday' },
  { date: '2027-08-17', name: 'রাখী পূর্ণিমা ~', type: 'festival' },
  { date: '2027-08-25', name: 'জন্মাষ্টমী ~', type: 'holiday' },
  { date: '2027-08-29', name: 'জাতীয় ক্রীড়া দিবস', type: 'observance' },
  { date: '2027-09-05', name: 'শিক্ষক দিবস', type: 'observance' },
  { date: '2027-09-14', name: 'হিন্দি দিবস', type: 'observance' },
  { date: '2027-09-15', name: "Engineers' Day", type: 'observance' },
  { date: '2027-09-17', name: 'বিশ্বকর্মা পূজা', type: 'festival' },
  { date: '2027-09-29', name: 'মহালয়া ~', type: 'holiday' },
  { date: '2027-10-02', name: 'গান্ধী জয়ন্তী', type: 'holiday' },
  { date: '2027-10-05', name: 'মহাষষ্ঠী ~', type: 'observance' },
  { date: '2027-10-06', name: 'মহাসপ্তমী ~', type: 'holiday' },
  { date: '2027-10-07', name: 'মহাষ্টমী ~', type: 'holiday' },
  { date: '2027-10-08', name: 'মহানবমী ~', type: 'holiday' },
  { date: '2027-10-09', name: 'বিজয়া দশমী ~', type: 'holiday' },
  { date: '2027-10-14', name: 'কোজাগরী লক্ষ্মী পূজা ~', type: 'holiday' },
  { date: '2027-10-29', name: 'কালী পূজা / দীপাবলি ~', type: 'holiday' },
  { date: '2027-10-31', name: 'ভাইফোঁটা ~', type: 'holiday' },
  { date: '2027-11-04', name: 'ছট পূজা ~', type: 'holiday' },
  { date: '2027-11-10', name: 'জগদ্ধাত্রী পূজা (নবমী) ~', type: 'observance' },
  { date: '2027-11-14', name: 'শিশু দিবস / গুরু নানক জয়ন্তী ~', type: 'holiday' },
  { date: '2027-12-01', name: 'World AIDS Day', type: 'observance' },
  { date: '2027-12-25', name: 'বড়দিন (Christmas)', type: 'holiday' },
  { date: '2027-12-31', name: "New Year's Eve", type: 'observance' },
];

export interface RashiInfo {
  id: string;
  name: string;
  lord: string;
  element: string;
}

export const RASHI_LIST: readonly RashiInfo[] = [
  { id: 'mesh', name: 'মেষ', lord: 'মঙ্গল', element: 'অগ্নি' },
  { id: 'brisha', name: 'বৃষ', lord: 'শুক্র', element: 'পৃথিবী' },
  { id: 'mithun', name: 'মিথুন', lord: 'বুধ', element: 'বায়ু' },
  { id: 'karkat', name: 'কর্কট', lord: 'চন্দ্র', element: 'জল' },
  { id: 'singha', name: 'সিংহ', lord: 'সূর্য', element: 'অগ্নি' },
  { id: 'kanya', name: 'কন্যা', lord: 'বুধ', element: 'পৃথিবী' },
  { id: 'tula', name: 'তুলা', lord: 'শুক্র', element: 'বায়ু' },
  { id: 'brishchik', name: 'বৃশ্চিক', lord: 'মঙ্গল', element: 'জল' },
  { id: 'dhanu', name: 'ধনু', lord: 'বৃহস্পতি', element: 'অগ্নি' },
  { id: 'makar', name: 'মকর', lord: 'শনি', element: 'পৃথিবী' },
  { id: 'kumbha', name: 'কুম্ভ', lord: 'শনি', element: 'বায়ু' },
  { id: 'meen', name: 'মীন', lord: 'বৃহস্পতি', element: 'জল' },
];

export function cleanEventName(raw: string): string {
  return raw.replace(/~/g, '').replace(/\s+/g, ' ').trim();
}
