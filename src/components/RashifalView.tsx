import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { RASHI_LIST } from '../data/calendarData';
import {
  addDays,
  formatEnglishDate,
  getBengaliDate,
  getBengaliWeekday,
  getPanjikaDetails,
} from '../utils/panjika';
import { getAllDailyHoroscopes } from '../utils/rashifal';
import { AdSlot } from './AdSlot';
import { MoonOrb, SunOrb } from './CelestialVisuals';
import { ZodiacMedallion } from './ZodiacGlyph';
import { DEFAULT_LOCATION, type PanjikaLocation } from '../utils/locations';

interface RashifalViewProps {
  dateKey: string;
  todayKey: string;
  location?: PanjikaLocation;
  onChangeDate: (nextKey: string) => void;
}

const ELEMENT_STYLES: Record<string, string> = {
  অগ্নি: 'bg-gradient-to-br from-[#b91c1c] to-[#ea580c] text-white',
  পৃথিবী: 'bg-gradient-to-br from-[#065f46] to-[#047857] text-white',
  বায়ু: 'bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] text-white',
  জল: 'bg-gradient-to-br from-[#1e295d] to-[#4f46e5] text-white',
};

export function RashifalView({
  dateKey,
  todayKey,
  location = DEFAULT_LOCATION,
  onChangeDate,
}: RashifalViewProps) {
  const [selectedRashiIndex, setSelectedRashiIndex] = useState(0);

  const horoscopes = getAllDailyHoroscopes(dateKey);
  const active = horoscopes[selectedRashiIndex] ?? horoscopes[0];
  const bn = getBengaliDate(dateKey);
  const { name: weekdayName } = getBengaliWeekday(dateKey);
  const englishDate = formatEnglishDate(dateKey, true);
  const isToday = dateKey === todayKey;
  const panjika = getPanjikaDetails(dateKey, location);

  return (
    <section aria-labelledby="rashifal-heading" className="animate-fade-soft">
      {/* Header & Date Selector */}
      <div className="bg-surface border border-hairline rounded-xl shadow-[0_10px_30px_-16px_rgba(30,41,93,0.22)] overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#1e295d] via-[#312e81] to-[#6d28d9] text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b-2 border-amber-400">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center -space-x-2 shrink-0">
              <SunOrb size={40} />
              <MoonOrb phaseRatio={panjika.moonPhaseRatio} size={38} />
            </div>
            <div>
              <p className="text-xs text-amber-200">সাধারণ রাশিফল (দৈনিক)</p>
              <h2
                id="rashifal-heading"
                className="font-display text-2xl sm:text-3xl text-white mt-0.5 leading-tight"
              >
                দৈনিক রাশিফল · <span className="bn-num font-bold">{bn.formatted}</span>
              </h2>
              <p className="text-sm text-indigo-100 mt-1 flex flex-wrap items-center gap-x-2">
                <span>{weekdayName}</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span className="font-serif-en text-xs sm:text-sm text-amber-100">{englishDate}</span>
                {isToday && (
                  <>
                    <span aria-hidden="true" className="text-white/40">·</span>
                    <span className="font-semibold text-amber-300">আজকের ফল</span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onChangeDate(addDays(dateKey, -1))}
              aria-label="আগের দিনের রাশিফল"
              className="min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center border border-white/25 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onChangeDate(todayKey)}
              className="min-h-[40px] px-4 rounded-lg text-sm font-bold bg-amber-400 text-[#2b1d14] hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              আজ
            </button>
            <button
              type="button"
              onClick={() => onChangeDate(addDays(dateKey, 1))}
              aria-label="পরের দিনের রাশিফল"
              className="min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center border border-white/25 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 12 Zodiac Sign Selector Grid */}
        <div
          role="tablist"
          aria-label="বারোটি রাশি নির্বাচন করুন"
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 border-b border-hairline"
        >
          {RASHI_LIST.map((rashi, idx) => {
            const isActive = idx === selectedRashiIndex;
            const activeClass = ELEMENT_STYLES[rashi.element] ?? 'bg-indigo-deep text-white';
            return (
              <button
                key={rashi.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedRashiIndex(idx)}
                className={`group min-h-[96px] px-2 py-3 flex flex-col items-center justify-center gap-2 border-r border-b border-hairline transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400 ${
                  isActive
                    ? activeClass
                    : 'bg-surface text-ink hover:bg-amber-50/80'
                }`}
              >
                <ZodiacMedallion
                  id={rashi.id}
                  size={44}
                  className={`transition-transform duration-200 ${
                    isActive ? 'scale-110 ring-2 ring-amber-200/80 rounded-full' : 'group-hover:scale-105'
                  }`}
                />
                <span className="text-sm font-bold leading-none">{rashi.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Rashi Reading Panel */}
        <div key={`${dateKey}-${active.rashi.id}`} role="tabpanel" className="p-5 sm:p-8 animate-fade-soft">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-hairline">
            <div className="flex items-center gap-4">
              <div className="shrink-0 animate-moon-float">
                <ZodiacMedallion id={active.rashi.id} size={76} />
              </div>
              <div>
                <h3 className="font-display text-3xl text-ink leading-tight">
                  {active.rashi.name} রাশি
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted mt-1">
                  অধিপতি গ্রহ: <span className="font-bold text-ink">{active.rashi.lord}</span> · তত্ত্ব:{' '}
                  <span className="font-bold text-ink">{active.rashi.element}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-ink-faint">শুভ রং:</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-hairline-strong inline-block shrink-0"
                    style={{ backgroundColor: active.luckyColorHex }}
                    aria-hidden="true"
                  />
                  {active.luckyColor}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-ink-faint">শুভ সংখ্যা:</span>
                <span className="font-bold text-sindur tabular-nums text-base">
                  {active.luckyNumberBn}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
            <div className="p-4 rounded-lg bg-amber-50/75 border border-amber-200/70">
              <h4 className="text-sm font-bold text-brass mb-1.5">আজকের সামগ্রিক ফল</h4>
              <p className="text-[15px] leading-relaxed text-ink-muted">{active.general}</p>
            </div>
            <div className="p-4 rounded-lg bg-emerald-soft/70 border border-emerald-200/70">
              <h4 className="text-sm font-bold text-emerald-ausp mb-1.5">কর্মজীবন ও অর্থ</h4>
              <p className="text-[15px] leading-relaxed text-ink-muted">{active.careerFinance}</p>
            </div>
            <div className="p-4 rounded-lg bg-sindur-soft/65 border border-rose-200/70">
              <h4 className="text-sm font-bold text-sindur mb-1.5">ভালোবাসা ও পরিবার</h4>
              <p className="text-[15px] leading-relaxed text-ink-muted">{active.loveFamily}</p>
            </div>
            <div className="p-4 rounded-lg bg-indigo-soft/75 border border-indigo-200/70">
              <h4 className="text-sm font-bold text-indigo-deep mb-1.5">স্বাস্থ্য</h4>
              <p className="text-[15px] leading-relaxed text-ink-muted">{active.health}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Rashifal Ad Slot */}
      <AdSlot variant="rashifal" />

      {/* Quick overview of all 12 signs */}
      <div className="mt-8 bg-surface border border-hairline rounded-xl overflow-hidden">
        <div className="px-5 sm:px-7 py-4 bg-[#f7efe0] border-b border-hairline">
          <h3 className="text-base font-bold text-indigo-deep bn-num">
            বারো রাশির একনজরে · {bn.shortFormatted}
          </h3>
          <p className="text-xs text-ink-muted mt-0.5">
            একই দিনে যতবারই দেখুন, রাশিফল একই থাকবে।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y divide-hairline sm:divide-y-0">
          {horoscopes.map((item, idx) => {
            const isSelected = idx === selectedRashiIndex;
            return (
              <button
                key={item.rashi.id}
                type="button"
                onClick={() => {
                  setSelectedRashiIndex(idx);
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                className={`p-4 sm:p-5 text-left border-b border-r border-hairline transition-colors cursor-pointer flex items-start gap-3 ${
                  isSelected ? 'bg-amber-50/80' : 'hover:bg-indigo-soft/40'
                }`}
              >
                <ZodiacMedallion id={item.rashi.id} size={38} className="mt-0.5" />
                <div className="min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-ink text-sm">{item.rashi.name}</span>
                    <span className="text-xs text-brass tabular-nums shrink-0">
                      সংখ্যা {item.luckyNumberBn}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted mt-1 leading-relaxed">{item.summary}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-xs text-ink-faint leading-relaxed">
        এটি সাধারণ দৈনিক রাশিফল—শুধু প্রতিদিনের ধারণা ও আনন্দের জন্য। জরুরি সিদ্ধান্তে বাস্তব পরিস্থিতি ও অভিজ্ঞদের পরামর্শ নেওয়াই ভালো।
      </p>
    </section>
  );
}
