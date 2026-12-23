import { useEffect, useRef, useState } from 'react';
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  BENGALI_WEEKDAYS_SHORT,
  ENGLISH_MONTHS,
} from '../data/calendarData';
import {
  addDays,
  getEventsForDate,
  getEventsForDateRange,
  getPanjikaDetails,
  parseDateKey,
  toBengaliDigits,
  type BengaliMonthPage,
} from '../utils/panjika';
import { SunOrb } from './CelestialVisuals';
import { MoonPhaseIcon } from './ZodiacGlyph';

interface CalendarGridProps {
  months: BengaliMonthPage[];
  activeYear: number;
  monthIndex: number; // index into months (0..12)
  selectedDateKey: string;
  todayKey: string;
  onChangeMonth: (nextMonthIndex: number) => void;
  onChangeYear: (nextYear: number) => void;
  onSelectDate: (dateKey: string) => void;
}

export function CalendarGrid({
  months,
  activeYear,
  monthIndex,
  selectedDateKey,
  todayKey,
  onChangeMonth,
  onChangeYear,
  onSelectDate,
}: CalendarGridProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement | null>(null);

  const activeMonth = months[monthIndex] ?? months[0];
  const startDate = parseDateKey(activeMonth.startKey);
  const startWeekday = startDate.getDay(); // 0=Sun..6=Sat

  const leadingBlanks = Array.from({ length: startWeekday }, (_, i) => i);
  const dayIndices = Array.from({ length: activeMonth.lengthDays }, (_, i) => i);

  const prevBnYear = activeYear - 594;
  const nextBnYear = activeYear - 593;
  const firstGroupMonths = months.filter((m) => m.year === prevBnYear);
  const secondGroupMonths = months.filter((m) => m.year === nextBnYear);

  // Close popover on outside click or Escape
  useEffect(() => {
    if (!pickerOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPickerOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, [pickerOpen]);

  return (
    <section
      aria-label="মাসিক বাংলা ক্যালেন্ডার"
      className="bg-surface border border-hairline rounded-xl shadow-[0_10px_30px_-16px_rgba(92,42,20,0.2)] overflow-visible"
    >
      {/* Pure Single Bengali Month Header */}
      <div className="px-4 sm:px-6 py-4 rounded-t-xl bg-gradient-to-r from-[#881337] via-[#991b1b] to-[#b45309] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b-2 border-amber-400">
        <div className="flex items-center gap-3">
          <SunOrb size={40} className="hidden sm:block shrink-0" />
          <div>
            <h2 className="font-display text-3xl sm:text-4xl text-white leading-tight">
              {activeMonth.month} <span className="bn-num font-bold">{activeMonth.yearBn}</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100 mt-0.5 flex flex-wrap items-center gap-x-2">
              <span className="font-serif-en text-xs sm:text-sm">
                {activeMonth.englishSpan}
              </span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>{activeMonth.season} কাল</span>
            </p>
          </div>
        </div>

        {/* Clean Month Switcher + Year-Grouped Popover Picker (NO scrollbar strip) */}
        <div className="flex items-center gap-1.5 relative shrink-0" ref={pickerRef}>
          <button
            type="button"
            onClick={() => onChangeMonth(monthIndex - 1)}
            aria-label="পূর্ববর্তী মাস"
            className="min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center border border-white/25 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setPickerOpen((prev) => !prev)}
            aria-expanded={pickerOpen}
            aria-haspopup="dialog"
            className="min-h-[40px] px-4 rounded-lg text-sm font-bold bg-amber-300 text-[#2b1d14] hover:bg-amber-200 transition-all duration-150 flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-sm"
          >
            <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{activeMonth.month}</span>
            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                pickerOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onChangeMonth(monthIndex + 1)}
            aria-label="পরবর্তী মাস"
            className="min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center border border-white/25 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Animated Year-Grouped Single Bengali Month Picker */}
          {pickerOpen && (
            <div
              role="dialog"
              aria-label="বাংলা মাস ও বছর নির্বাচন করুন"
              className="absolute left-0 sm:left-auto sm:right-0 top-[calc(100%+8px)] z-40 w-[min(92vw,396px)] bg-surface border-2 border-amber-300 rounded-xl shadow-[0_20px_48px_-14px_rgba(43,29,20,0.38)] p-4 animate-modal-pop text-ink"
            >
              {/* Dynamic Year Switcher */}
              <div className="mb-3.5 pb-3 border-b border-hairline flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onChangeYear(activeYear - 1)}
                  aria-label="আগের বছর"
                  className="min-w-[34px] min-h-[34px] rounded-lg border border-hairline bg-surface-subtle hover:bg-amber-50 hover:border-amber-300 flex items-center justify-center text-ink transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="text-center leading-tight">
                  <p className="font-serif-en text-base font-bold text-ink">{activeYear}</p>
                  <p className="bn-num text-[11px] font-semibold text-brass">
                    {toBengaliDigits(prevBnYear)}–{toBengaliDigits(nextBnYear)} বঙ্গাব্দ
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onChangeYear(activeYear + 1)}
                  aria-label="পরের বছর"
                  className="min-w-[34px] min-h-[34px] rounded-lg border border-hairline bg-surface-subtle hover:bg-amber-50 hover:border-amber-300 flex items-center justify-center text-ink transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* First Bangabda year group (Poush–Chaitra) */}
              <div>
                <p className="text-xs font-semibold text-brass mb-2 flex items-center justify-between">
                  <span className="bn-num">{toBengaliDigits(prevBnYear)} বঙ্গাব্দ</span>
                  <span className="font-serif-en font-normal text-ink-faint">
                    Dec {activeYear - 1} – Apr {activeYear}
                  </span>
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {firstGroupMonths.map((m) => {
                    const isActive = m.index === monthIndex;
                    const evCount = getEventsForDateRange(m.startKey, m.endKey).length;
                    return (
                      <button
                        key={`${m.year}-${m.month}`}
                        type="button"
                        onClick={() => {
                          onChangeMonth(m.index);
                          setPickerOpen(false);
                        }}
                        className={`p-2 rounded-lg text-center border transition-all duration-150 cursor-pointer flex flex-col items-center justify-center min-h-[54px] ${
                          isActive
                            ? 'bg-gradient-to-br from-[#991b1b] to-[#b45309] text-white border-amber-400 shadow-sm'
                            : 'bg-surface border-hairline hover:bg-amber-50 hover:border-amber-300 text-ink'
                        }`}
                      >
                        <span className="font-display text-base leading-tight">{m.month}</span>
                        <span
                          className={`text-[10px] mt-0.5 tabular-nums ${
                            isActive ? 'text-amber-100' : 'text-ink-faint'
                          }`}
                        >
                          {evCount > 0 ? `${toBengaliDigits(evCount)} দিন` : `${toBengaliDigits(m.lengthDays)} দিন`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Second Bangabda year group (Baishakh–Poush) */}
              <div className="mt-4 pt-3 border-t border-hairline">
                <p className="text-xs font-semibold text-indigo-deep mb-2 flex items-center justify-between">
                  <span className="bn-num">{toBengaliDigits(nextBnYear)} বঙ্গাব্দ</span>
                  <span className="font-serif-en font-normal text-ink-faint">
                    Apr {activeYear} – Jan {activeYear + 1}
                  </span>
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {secondGroupMonths.map((m) => {
                    const isActive = m.index === monthIndex;
                    const evCount = getEventsForDateRange(m.startKey, m.endKey).length;
                    return (
                      <button
                        key={`${m.year}-${m.month}`}
                        type="button"
                        onClick={() => {
                          onChangeMonth(m.index);
                          setPickerOpen(false);
                        }}
                        className={`p-2 rounded-lg text-center border transition-all duration-150 cursor-pointer flex flex-col items-center justify-center min-h-[54px] ${
                          isActive
                            ? 'bg-gradient-to-br from-[#991b1b] to-[#b45309] text-white border-amber-400 shadow-sm'
                            : 'bg-surface border-hairline hover:bg-indigo-soft/60 hover:border-indigo-300 text-ink'
                        }`}
                      >
                        <span className="font-display text-base leading-tight">{m.month}</span>
                        <span
                          className={`text-[10px] font-serif-en mt-0.5 ${
                            isActive ? 'text-amber-100' : 'text-ink-faint'
                          }`}
                        >
                          {evCount > 0 ? `${toBengaliDigits(evCount)} উৎসব` : m.shortEnglishSpan}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 border-b border-hairline bg-gradient-to-r from-sindur-soft/80 via-surface-subtle/90 to-indigo-soft/50">
        {BENGALI_WEEKDAYS_SHORT.map((day, idx) => (
          <div
            key={day}
            className={`py-2.5 text-center text-xs sm:text-sm font-bold ${
              idx === 0 ? 'text-sindur' : idx === 6 ? 'text-indigo-deep' : 'text-ink'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Single Bengali Month Calendar Grid (১ → ৩০/৩১/৩২) */}
      <div key={`${activeMonth.year}-${activeMonth.month}`} className="grid grid-cols-7 animate-fade-soft">
        {leadingBlanks.map((blank) => (
          <div
            key={`blank-${blank}`}
            className="min-h-[68px] sm:min-h-[90px] border-r border-b border-hairline bg-surface-subtle/30"
            aria-hidden="true"
          />
        ))}

        {dayIndices.map((offset) => {
          const dateKey = addDays(activeMonth.startKey, offset);
          const bnDayNum = offset + 1;
          const bnDayText = toBengaliDigits(bnDayNum);
          const dateObj = parseDateKey(dateKey);
          const weekday = dateObj.getDay();
          const enMonthIdx = dateObj.getMonth();
          const enDayNum = dateObj.getDate();

          const events = getEventsForDate(dateKey);
          const hasHolidayOrFestival = events.some(
            (ev) => ev.type === 'holiday' || ev.type === 'festival'
          );
          const hasObservance = events.some((ev) => ev.type === 'observance');
          const panjika = getPanjikaDetails(dateKey);

          const isToday = dateKey === todayKey;
          const isSelected = dateKey === selectedDateKey;
          const isRed = weekday === 0 || hasHolidayOrFestival;
          const showEnMonth = offset === 0 || enDayNum === 1;

          const tooltipText = [
            `${bnDayText} ${activeMonth.month} ${activeMonth.yearBn}`,
            `${ENGLISH_MONTHS[enMonthIdx]} ${enDayNum}, ${dateObj.getFullYear()}`,
            `${panjika.tithiName} (${panjika.paksha})`,
            ...events.map((e) => e.displayName),
          ].join(' · ');

          return (
            <button
              key={dateKey}
              type="button"
              onClick={() => onSelectDate(dateKey)}
              title={tooltipText}
              aria-label={tooltipText}
              aria-pressed={isSelected}
              className={`group relative min-h-[70px] sm:min-h-[92px] p-1.5 sm:p-2.5 text-left border-r border-b border-hairline flex flex-col justify-between transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sindur ${
                isSelected
                  ? 'bg-gradient-to-br from-indigo-soft via-white to-amber-50 ring-2 ring-inset ring-indigo-deep z-10 shadow-sm'
                  : isToday
                    ? 'bg-gradient-to-br from-amber-100 to-amber-50 ring-2 ring-inset ring-sun-gold/90'
                    : hasHolidayOrFestival
                      ? 'bg-sindur-soft/65 hover:bg-sindur-soft hover:z-10'
                      : weekday === 0
                        ? 'bg-rose-50/45 hover:bg-rose-50'
                        : 'bg-surface hover:bg-amber-50/60 hover:z-10'
              }`}
            >
              {/* Top row: LARGE Bengali Date Numeral + Moon / Observance Dot */}
              <div className="flex items-start justify-between gap-1 w-full">
                <span
                  className={`bn-num text-[26px] sm:text-[32px] font-extrabold leading-none transition-transform duration-150 group-hover:scale-105 ${
                    isRed ? 'text-sindur' : weekday === 6 ? 'text-indigo-deep' : 'text-ink'
                  }`}
                >
                  {bnDayText}
                </span>

                <div className="flex items-center gap-1 pt-0.5 shrink-0">
                  {panjika.specialTithi && (
                    <MoonPhaseIcon
                      phase={panjika.specialTithi}
                      className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5"
                    />
                  )}
                  {hasObservance && (
                    <span
                      className="w-2 h-2 rounded-full bg-indigo-day shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>

              {/* Event text on tablet/desktop */}
              {events.length > 0 && (
                <p
                  className={`hidden sm:block text-[10px] leading-tight truncate mt-1 ${
                    hasHolidayOrFestival ? 'text-sindur font-semibold' : 'text-indigo-day font-medium'
                  }`}
                >
                  {events[0].displayName}
                </p>
              )}

              {/* Bottom row: Today badge + SMALL English Date */}
              <div className="w-full flex items-center justify-between gap-1 mt-1">
                {isToday ? (
                  <span className="text-[9px] sm:text-[10px] font-bold text-brass leading-none">
                    আজ
                  </span>
                ) : (
                  <span className="text-[9px] sm:text-[10px] text-ink-faint leading-none truncate">
                    <span className="hidden sm:inline">{panjika.specialTithi === 'purnima' ? 'পূর্ণিমা' : panjika.specialTithi === 'amavasya' ? 'অমাবস্যা' : panjika.specialTithi === 'ekadashi' ? 'একাদশী' : ''}</span>
                  </span>
                )}

                <span
                  className={`text-[10px] sm:text-xs font-serif-en font-bold leading-none tabular-nums ${
                    isRed ? 'text-sindur/85' : 'text-ink-muted'
                  }`}
                >
                  {showEnMonth ? `${ENGLISH_MONTHS[enMonthIdx].slice(0, 3)} ${enDayNum}` : enDayNum}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Vibrant Unboxed Legend */}
      <div className="px-4 sm:px-6 py-3 rounded-b-xl bg-gradient-to-r from-surface-subtle/80 via-amber-50/50 to-indigo-soft/50 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="bn-num text-base font-extrabold text-sindur leading-none">
            {toBengaliDigits(15)}
          </span>
          ছুটি / উৎসব ও রবিবার
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-indigo-day inline-block" aria-hidden="true" />
          বিশেষ দিন
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MoonPhaseIcon phase="purnima" className="w-3 h-3" />
          পূর্ণিমা
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MoonPhaseIcon phase="amavasya" className="w-3 h-3" />
          অমাবস্যা
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MoonPhaseIcon phase="ekadashi" className="w-3 h-3" />
          একাদশী
        </span>
      </div>
    </section>
  );
}
