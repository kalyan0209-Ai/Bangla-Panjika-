import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { cleanEventName, type EventType } from '../data/calendarData';
import { getEventsForYear } from '../utils/perpetualEngine';
import {
  formatEnglishDate,
  getBengaliDate,
  getBengaliMonthIndexForDate,
  getBengaliWeekday,
  getCalendarBengaliMonths,
  toBengaliDigits,
} from '../utils/panjika';

interface EventsViewProps {
  activeYear: number;
  onChangeYear: (nextYear: number) => void;
  onSelectDateInCalendar: (dateKey: string) => void;
}

type FilterOption = 'all' | EventType;

const FILTER_LABELS: ReadonlyArray<{ id: FilterOption; label: string }> = [
  { id: 'all', label: 'সব দিন' },
  { id: 'holiday', label: 'ছুটি' },
  { id: 'festival', label: 'উৎসব' },
  { id: 'observance', label: 'বিশেষ দিন' },
];

export function EventsView({
  activeYear,
  onChangeYear,
  onSelectDateInCalendar,
}: EventsViewProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');

  const groupedByMonth = useMemo(() => {
    const q = query.trim().toLowerCase();
    const bnMonths = getCalendarBengaliMonths(activeYear);
    const yearEvents = getEventsForYear(activeYear);
    const filtered = yearEvents
      .map((ev) => ({
        ...ev,
        displayName: cleanEventName(ev.name),
        bengali: getBengaliDate(ev.date),
        weekday: getBengaliWeekday(ev.date).name,
        bnMonthIdx: getBengaliMonthIndexForDate(ev.date, activeYear),
      }))
      .filter((ev) => {
        if (filter !== 'all' && ev.type !== filter) return false;
        if (!q) return true;
        const monthInfo = bnMonths[ev.bnMonthIdx];
        return (
          ev.displayName.toLowerCase().includes(q) ||
          ev.bengali.formatted.toLowerCase().includes(q) ||
          monthInfo.englishSpan.toLowerCase().includes(q) ||
          ev.date.includes(q)
        );
      });

    const groups: Array<{ monthInfo: (typeof bnMonths)[number]; items: typeof filtered }> = [];
    for (const monthInfo of bnMonths) {
      const items = filtered.filter((ev) => ev.bnMonthIdx === monthInfo.index);
      if (items.length > 0) {
        groups.push({ monthInfo, items });
      }
    }
    return { groups, totalCount: filtered.length };
  }, [activeYear, filter, query]);

  const bnSpan = `${toBengaliDigits(activeYear - 594)}–${toBengaliDigits(activeYear - 593)}`;

  return (
    <section aria-labelledby="events-heading" className="animate-fade-soft">
      <div className="bg-surface border border-hairline rounded-xl shadow-[0_10px_30px_-16px_rgba(92,42,20,0.2)] overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#881337] via-[#991b1b] to-[#b45309] text-white border-b-2 border-amber-400 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <p className="text-xs text-amber-100 bn-num">পশ্চিমবঙ্গ · {bnSpan} বঙ্গাব্দ</p>
            <div className="flex items-center gap-2.5 mt-1 flex-wrap">
              <h2
                id="events-heading"
                className="font-display text-2xl sm:text-3xl text-white leading-tight"
              >
                <span className="font-serif-en font-bold">{activeYear}</span> সালের ছুটি ও উৎসব
              </h2>
              <div className="inline-flex items-center gap-1 bg-white/15 border border-white/25 rounded-lg p-0.5">
                <button
                  type="button"
                  onClick={() => onChangeYear(activeYear - 1)}
                  aria-label="আগের বছরের উৎসব"
                  className="w-7 h-7 rounded-md hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeYear(activeYear + 1)}
                  aria-label="পরের বছরের উৎসব"
                  className="w-7 h-7 rounded-md hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-amber-50/90 mt-1 bn-num">
              মোট {toBengaliDigits(groupedByMonth.totalCount)}টি দিন
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Filter tabs */}
            <div className="flex items-center p-1 bg-white/15 border border-white/25 rounded-lg overflow-x-auto">
              {FILTER_LABELS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[34px] ${
                    filter === opt.id
                      ? 'bg-amber-300 text-[#2b1d14] shadow-sm'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="উৎসব বা মাস খুঁজুন..."
                aria-label="উৎসব বা মাস খুঁজুন"
                className="w-full sm:w-52 min-h-[42px] pl-9 pr-3 text-sm bg-white border border-amber-200 rounded-lg text-ink placeholder:text-ink-faint focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              />
            </div>
          </div>
        </div>

        {groupedByMonth.groups.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-base text-ink-muted">
              এই নামে কোনো ছুটি বা উৎসব খুঁজে পাওয়া যায়নি।
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold rounded-lg border border-hairline-strong text-ink hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              সব দিন দেখুন
            </button>
          </div>
        ) : (
          <div>
            {groupedByMonth.groups.map(({ monthInfo, items }) => (
              <div key={`${monthInfo.year}-${monthInfo.month}`}>
                <div className="px-5 sm:px-7 py-2.5 bg-[#f7efe0] border-y border-hairline flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-x-2.5">
                    <h3 className="text-lg font-bold text-sindur bn-num">
                      {monthInfo.month} {monthInfo.yearBn}
                    </h3>
                    <span className="font-serif-en text-xs font-semibold text-ink-muted">
                      {monthInfo.englishSpan}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-ink-muted bn-num shrink-0">
                    {toBengaliDigits(items.length)}টি দিন
                  </span>
                </div>

                <ul className="divide-y divide-hairline/80">
                  {items.map((ev) => {
                    const isHoliday = ev.type === 'holiday';
                    const isFestival = ev.type === 'festival';
                    const isRed = isHoliday || isFestival;
                    const typeLabel = isHoliday
                      ? 'ছুটি'
                      : isFestival
                        ? 'উৎসব'
                        : 'বিশেষ দিন';

                    return (
                      <li key={`${ev.date}-${ev.displayName}`}>
                        <button
                          type="button"
                          onClick={() => onSelectDateInCalendar(ev.date)}
                          className="w-full px-5 sm:px-7 py-3.5 text-left hover:bg-[#fdf6ea] transition-colors cursor-pointer flex items-center gap-3.5 sm:gap-5 group"
                        >
                          {/* Tactile Bengali Tear-Off Date Leaf */}
                          <div
                            className={`w-[58px] sm:w-[64px] shrink-0 rounded-lg border text-center overflow-hidden shadow-[0_2px_6px_-4px_rgba(43,29,20,0.2)] ${
                              isRed
                                ? 'border-rose-200 bg-rose-50/70'
                                : 'border-indigo-200 bg-indigo-50/60'
                            }`}
                          >
                            <div
                              className={`text-[10px] font-semibold py-0.5 leading-tight text-white ${
                                isRed ? 'bg-sindur' : 'bg-indigo-day'
                              }`}
                            >
                              {ev.bengali.month}
                            </div>
                            <div
                              className={`bn-num text-2xl sm:text-[26px] font-extrabold leading-none py-1.5 ${
                                isRed ? 'text-sindur' : 'text-indigo-deep'
                              }`}
                            >
                              {ev.bengali.dayBn}
                            </div>
                          </div>

                          {/* Tight, human-readable festival name & weekday/English subline */}
                          <div className="min-w-0 flex-1">
                            <p className="text-[15px] sm:text-base font-bold text-ink leading-snug group-hover:text-sindur transition-colors">
                              {ev.displayName}
                            </p>
                            <p className="mt-0.5 text-xs sm:text-[13px] text-ink-muted flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <span className="font-medium text-ink/80">{ev.weekday}</span>
                              <span aria-hidden="true" className="text-hairline-strong">·</span>
                              <span className="bn-num">{ev.bengali.yearBn} বঙ্গাব্দ</span>
                              <span aria-hidden="true" className="text-hairline-strong">·</span>
                              <span className="font-serif-en text-xs font-semibold text-ink-muted">
                                {formatEnglishDate(ev.date, false)}
                              </span>
                            </p>
                          </div>

                          {/* Subtle printed-almanac type tag */}
                          <span
                            className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-md border ${
                              isRed
                                ? 'bg-sindur-soft/80 border-rose-200 text-sindur'
                                : 'bg-indigo-soft/80 border-indigo-200 text-indigo-day'
                            }`}
                          >
                            {typeLabel}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
