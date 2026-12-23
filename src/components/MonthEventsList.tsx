import {
  formatEnglishDate,
  getBengaliDate,
  getBengaliWeekday,
  getEventsForDateRange,
  toBengaliDigits,
  type BengaliMonthPage,
} from '../utils/panjika';

interface MonthEventsListProps {
  activeMonth: BengaliMonthPage;
  selectedDateKey: string;
  onSelectDate: (dateKey: string) => void;
}

export function MonthEventsList({
  activeMonth,
  selectedDateKey,
  onSelectDate,
}: MonthEventsListProps) {
  const events = getEventsForDateRange(activeMonth.startKey, activeMonth.endKey);

  return (
    <section
      aria-labelledby="month-events-heading"
      className="bg-surface border border-hairline rounded-xl overflow-hidden shadow-[0_8px_24px_-16px_rgba(92,42,20,0.2)]"
    >
      <div className="px-5 sm:px-6 py-4 bg-[#f7efe0] border-b border-hairline flex flex-wrap items-baseline justify-between gap-2">
        <h3 id="month-events-heading" className="text-base font-bold text-ink bn-num">
          <span className="text-xl text-sindur font-extrabold">
            {activeMonth.month} {activeMonth.yearBn}
          </span>{' '}
          মাসের উৎসব ও ছুটি
        </h3>
        <span className="text-xs font-semibold text-ink-muted bn-num">
          মোট {toBengaliDigits(events.length)}টি দিন
        </span>
      </div>

      {events.length === 0 ? (
        <p className="px-5 sm:px-6 py-8 text-sm text-ink-muted">
          এই মাসে কোনো নির্ধারিত ছুটি বা উৎসব নেই।
        </p>
      ) : (
        <ul className="divide-y divide-hairline/80">
          {events.map((ev) => {
            const isHoliday = ev.type === 'holiday';
            const isFestival = ev.type === 'festival';
            const isRed = isHoliday || isFestival;
            const isSelected = ev.date === selectedDateKey;
            const bn = getBengaliDate(ev.date);
            const weekday = getBengaliWeekday(ev.date).name;
            const typeLabel = isHoliday
              ? 'ছুটি'
              : isFestival
                ? 'উৎসব'
                : 'বিশেষ দিন';

            return (
              <li key={`${ev.date}-${ev.displayName}`}>
                <button
                  type="button"
                  onClick={() => onSelectDate(ev.date)}
                  className={`w-full px-5 sm:px-6 py-3.5 text-left transition-colors cursor-pointer flex items-center gap-3.5 sm:gap-4 group ${
                    isSelected ? 'bg-amber-50' : 'hover:bg-[#fdf6ea]'
                  }`}
                >
                  {/* Tactile Bengali Tear-Off Date Leaf */}
                  <div
                    className={`w-[54px] sm:w-[60px] shrink-0 rounded-lg border text-center overflow-hidden shadow-[0_2px_6px_-4px_rgba(43,29,20,0.2)] ${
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
                      {bn.month}
                    </div>
                    <div
                      className={`bn-num text-xl sm:text-2xl font-extrabold leading-none py-1.5 ${
                        isRed ? 'text-sindur' : 'text-indigo-deep'
                      }`}
                    >
                      {bn.dayBn}
                    </div>
                  </div>

                  {/* Tight festival name + Bengali weekday & crisp English date */}
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-bold text-ink leading-snug group-hover:text-sindur transition-colors">
                      {ev.displayName}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted flex flex-wrap items-center gap-x-2">
                      <span>{weekday}</span>
                      <span aria-hidden="true" className="text-hairline-strong">·</span>
                      <span className="font-serif-en font-semibold text-ink-muted">
                        {formatEnglishDate(ev.date, false)}
                      </span>
                    </p>
                  </div>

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
      )}
    </section>
  );
}
